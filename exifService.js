const fs = require('fs');
const exifParser = require('exif-parser');

/**
 * 从图片文件中提取 EXIF 数据
 * @param {string} imagePath - 图片文件路径
 * @returns {Promise<Object>} - 提取并格式化的 EXIF 数据
 */
async function extractExif(imagePath) {
  try {
    // 读取图片文件
    const buffer = fs.readFileSync(imagePath);
    
    // 解析 EXIF 数据
    const parser = exifParser.create(buffer);
    const result = parser.parse();
    
    // 格式化和结构化 EXIF 数据
    const exifData = formatExifData(result);
    
    return exifData;
  } catch (error) {
    console.error('EXIF 提取错误:', error.message);
    // 如果没有 EXIF 数据或出错，返回空对象
    return {
      warning: '未找到 EXIF 数据或无法提取 EXIF 数据'
    };
  }
}

/**
 * 将原始 EXIF 数据格式化为结构化格式
 * @param {Object} rawData - 解析器提供的原始 EXIF 数据
 * @returns {Object} - 格式化的 EXIF 数据
 */
function formatExifData(rawData) {
  const tags = rawData.tags || {};
  const imageSize = rawData.imageSize || {};
  
  const exifData = {
    // 基本信息
    make: tags.Make || null,
    model: tags.Model || null,
    software: tags.Software || null,
    
    // 日期和时间
    dateTime: tags.DateTime ? formatDateTime(tags.DateTime) : null,
    dateTimeOriginal: tags.DateTimeOriginal ? formatDateTime(tags.DateTimeOriginal) : null,
    dateTimeDigitized: tags.DateTimeDigitized ? formatDateTime(tags.DateTimeDigitized) : null,
    
    // 相机设置
    exposureTime: tags.ExposureTime ? formatExposureTime(tags.ExposureTime) : null,
    fNumber: tags.FNumber || null,
    iso: tags.ISO || null,
    focalLength: tags.FocalLength || null,
    flash: tags.Flash !== undefined ? formatFlash(tags.Flash) : null,
    
    // 图片属性
    width: imageSize.width || tags.ImageWidth || null,
    height: imageSize.height || tags.ImageHeight || null,
    orientation: tags.Orientation || null,
    
    // 作者信息
    artist: tags.Artist || null,
    copyright: tags.Copyright || null,
    
    // 描述
    imageDescription: tags.ImageDescription || null,
    userComment: tags.UserComment || null
  };
  
  // GPS 信息
  if (tags.GPSLatitude && tags.GPSLongitude) {
    exifData.gps = {
      latitude: tags.GPSLatitude,
      longitude: tags.GPSLongitude,
      altitude: tags.GPSAltitude || null
    };
  }
  
  // 移除空值
  Object.keys(exifData).forEach(key => {
    if (exifData[key] === null) {
      delete exifData[key];
    }
  });
  
  return exifData;
}

/**
 * 将 Unix 时间戳格式化为可读的日期字符串
 * @param {number} timestamp - Unix 时间戳
 * @returns {string} - 格式化的日期字符串
 */
function formatDateTime(timestamp) {
  const date = new Date(timestamp * 1000);
  return date.toISOString().replace('T', ' ').substring(0, 19);
}

/**
 * 将曝光时间格式化为可读字符串
 * @param {number} exposureTime - 曝光时间（秒）
 * @returns {string} - 格式化的曝光时间
 */
function formatExposureTime(exposureTime) {
  if (exposureTime < 1) {
    return `1/${Math.round(1 / exposureTime)}`;
  }
  return `${exposureTime}s`;
}

/**
 * 将闪光灯值格式化为可读字符串
 * @param {number} flash - 闪光灯值
 * @returns {string} - 格式化的闪光灯字符串
 */
function formatFlash(flash) {
  const flashModes = {
    0: '无闪光',
    1: '闪光灯闪光',
    5: '闪光灯闪光，未检测到返回',
    7: '闪光灯闪光，检测到返回',
    9: '闪光灯闪光，强制',
    13: '闪光灯闪光，强制，未检测到返回',
    15: '闪光灯闪光，强制，检测到返回',
    16: '无闪光，强制',
    24: '无闪光，自动',
    25: '闪光灯闪光，自动',
    29: '闪光灯闪光，自动，未检测到返回',
    31: '闪光灯闪光，自动，检测到返回',
    32: '无闪光灯可用'
  };
  return flashModes[flash] || `闪光模式 ${flash}`;
}

module.exports = {
  extractExif,
  formatExifData
};
