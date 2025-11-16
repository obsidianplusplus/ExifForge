const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const piexif = require('piexifjs');

/**
 * 修改图片文件中的 EXIF 数据
 * @param {string} imagePath - 原始图片路径
 * @param {Object} modifications - 要应用的 EXIF 修改
 * @param {Object} options - 处理选项
 * @param {boolean} options.lossless - 是否无损修改（不重新编码）
 * @param {number} options.quality - JPEG 质量（1-100，仅在非无损模式下有效）
 * @returns {Promise<string>} - 修改后图片的路径
 */
async function modifyExif(imagePath, modifications, options = {}) {
  try {
    // 读取原始图片
    const imageBuffer = fs.readFileSync(imagePath);
    
    // 获取图片数据为二进制格式
    const imageData = imageBuffer.toString('binary');
    
    // 尝试获取现有的 EXIF 数据
    let exifObj = {};
    try {
      const exifData = piexif.load(imageData);
      exifObj = exifData;
    } catch (e) {
      // 没有现有的 EXIF 数据，创建新结构
      exifObj = {
        "0th": {},
        "Exif": {},
        "GPS": {},
        "Interop": {},
        "1st": {},
        "thumbnail": null
      };
    }
    
    // 应用修改
    applyModifications(exifObj, modifications);
    
    // 将 EXIF 对象转换为字节
    const exifBytes = piexif.dump(exifObj);
    
    // 生成输出文件名
    const ext = path.extname(imagePath);
    const basename = path.basename(imagePath, ext);
    const outputPath = path.join('downloads', `modified_${basename}${ext}`);
    
    // 将 EXIF 数据插入图片
    const newImageData = piexif.insert(exifBytes, imageData);
    const newImageBuffer = Buffer.from(newImageData, 'binary');
    
    // 设置默认选项
    const { lossless = false, quality = 95 } = options;
    
    if (lossless) {
      // 无损修改：直接写入文件，不重新编码
      fs.writeFileSync(outputPath, newImageBuffer);
    } else {
      // 有损修改：使用 sharp 重新编码，可以调整质量
      const validQuality = Math.max(1, Math.min(100, quality)); // 确保质量在 1-100 范围内
      
      await sharp(newImageBuffer)
        .withMetadata() // 保留输入图片里的 EXIF（包括刚写入的 GPS）
        .jpeg({ quality: validQuality }) // 可调节的 JPEG 质量
        .toFile(outputPath);
    }
    
    return outputPath;
  } catch (error) {
    console.error('EXIF 修改错误:', error);
    throw new Error(`修改 EXIF 数据失败: ${error.message}`);
  }
}

/**
 * 将修改应用到 EXIF 对象
 * @param {Object} exifObj - EXIF 对象结构
 * @param {Object} modifications - 要应用的修改
 */
function applyModifications(exifObj, modifications) {
  // 字段名到 EXIF 标签的映射
  const tagMap = {
    // 0th IFD (图像文件目录)
    make: { ifd: '0th', tag: piexif.ImageIFD.Make },
    model: { ifd: '0th', tag: piexif.ImageIFD.Model },
    software: { ifd: '0th', tag: piexif.ImageIFD.Software },
    orientation: { ifd: '0th', tag: piexif.ImageIFD.Orientation },
    artist: { ifd: '0th', tag: piexif.ImageIFD.Artist },
    copyright: { ifd: '0th', tag: piexif.ImageIFD.Copyright },
    imageDescription: { ifd: '0th', tag: piexif.ImageIFD.ImageDescription },
    
    // Exif IFD
    dateTime: { ifd: '0th', tag: piexif.ImageIFD.DateTime },
    dateTimeOriginal: { ifd: 'Exif', tag: piexif.ExifIFD.DateTimeOriginal },
    dateTimeDigitized: { ifd: 'Exif', tag: piexif.ExifIFD.DateTimeDigitized },
    exposureTime: { ifd: 'Exif', tag: piexif.ExifIFD.ExposureTime },
    fNumber: { ifd: 'Exif', tag: piexif.ExifIFD.FNumber },
    iso: { ifd: 'Exif', tag: piexif.ExifIFD.ISOSpeedRatings },
    focalLength: { ifd: 'Exif', tag: piexif.ExifIFD.FocalLength },
    flash: { ifd: 'Exif', tag: piexif.ExifIFD.Flash },
    userComment: { ifd: 'Exif', tag: piexif.ExifIFD.UserComment }
  };
  
  // 应用每个修改
  Object.keys(modifications).forEach(key => {
    const value = modifications[key];
    if (value === null || value === undefined || value === '') {
      return; // 跳过空值
    }
    
    const mapping = tagMap[key];
    if (mapping) {
      const ifd = mapping.ifd;
      const tag = mapping.tag;
      
      // 根据字段类型格式化值
      let formattedValue = formatValueForExif(key, value);
      
      if (formattedValue !== null) {
        exifObj[ifd][tag] = formattedValue;
      }
    }
  });
  
  // 单独处理 GPS 数据
  if (modifications.gps) {
    applyGpsModifications(exifObj, modifications.gps);
  }
}

/**
 * 根据字段类型格式化 EXIF 值
 * @param {string} key - 字段名
 * @param {*} value - 要格式化的值
 * @returns {*} - 格式化后的值
 */
function formatValueForExif(key, value) {
  // 日期/时间字段需要特定格式: "YYYY:MM:DD HH:MM:SS"
  if (key.includes('date') || key.includes('Date') || key.includes('Time')) {
    return formatDateTimeForExif(value);
  }
  
  // 数值字段
  if (key === 'fNumber' || key === 'focalLength') {
    // 存储为有理数 [分子, 分母]
    const num = parseFloat(value);
    return [Math.round(num * 10), 10];
  }
  
  if (key === 'iso') {
    return parseInt(value);
  }
  
  if (key === 'orientation') {
    return parseInt(value);
  }
  
  if (key === 'flash') {
    return parseInt(value);
  }
  
  if (key === 'exposureTime') {
    // 解析曝光时间，如 "1/125" 或 "2s"
    if (typeof value === 'string' && value.includes('/')) {
      const parts = value.split('/');
      return [parseInt(parts[0]), parseInt(parts[1])];
    }
    const num = parseFloat(value);
    return [Math.round(num * 1000), 1000];
  }
  
  // 字符串字段
  return value.toString();
}

/**
 * 为 EXIF 格式化日期/时间值
 * @param {string} value - 日期/时间值
 * @returns {string} - 格式化后的日期/时间
 */
function formatDateTimeForExif(value) {
  try {
    // 如果已经是正确格式，直接返回
    if (/^\d{4}:\d{2}:\d{2} \d{2}:\d{2}:\d{2}$/.test(value)) {
      return value;
    }
    
    // 尝试解析为日期
    const date = new Date(value);
    if (isNaN(date.getTime())) {
      return value; // 如果无法解析，返回原值
    }
    
    // 格式化为 EXIF 日期: "YYYY:MM:DD HH:MM:SS"
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    
    return `${year}:${month}:${day} ${hours}:${minutes}:${seconds}`;
  } catch (e) {
    return value;
  }
}

/**
 * 应用 GPS 修改
 * @param {Object} exifObj - EXIF 对象
 * @param {Object} gps - GPS 数据
 */
function applyGpsModifications(exifObj, gps) {
  // 确保 GPS IFD 存在
  exifObj.GPS = exifObj.GPS || {};
  
  if (gps.latitude !== undefined && gps.longitude !== undefined) {
    // 将十进制度数转换为度、分、秒
    const lat = convertToDegreesMinutesSeconds(gps.latitude, true);
    const lon = convertToDegreesMinutesSeconds(gps.longitude, false);
    
    exifObj.GPS[piexif.GPSIFD.GPSLatitude] = lat.dms;
    exifObj.GPS[piexif.GPSIFD.GPSLatitudeRef] = lat.ref;
    exifObj.GPS[piexif.GPSIFD.GPSLongitude] = lon.dms;
    exifObj.GPS[piexif.GPSIFD.GPSLongitudeRef] = lon.ref;
    
    if (gps.altitude !== undefined) {
      // 使用整数有理数确保精度
      exifObj.GPS[piexif.GPSIFD.GPSAltitude] = [
        Math.round(Math.abs(gps.altitude) * 100),
        100
      ];
      exifObj.GPS[piexif.GPSIFD.GPSAltitudeRef] = gps.altitude >= 0 ? 0 : 1;
    }
  }
}

/**
 * 将十进制度数转换为度、分、秒
 * @param {number} decimal - 十进制度数
 * @param {boolean} isLatitude - 纬度为 true，经度为 false
 * @returns {Object} - DMS 格式和参考方向
 */
function convertToDegreesMinutesSeconds(decimal, isLatitude = true) {
  const absolute = Math.abs(decimal);
  const degrees = Math.floor(absolute);
  const minutesDecimal = (absolute - degrees) * 60;
  const minutes = Math.floor(minutesDecimal);
  const seconds = Math.round((minutesDecimal - minutes) * 60 * 100);
  
  let ref;
  if (isLatitude) {
    ref = decimal >= 0 ? 'N' : 'S';
  } else {
    ref = decimal >= 0 ? 'E' : 'W';
  }
  
  return {
    dms: [[degrees, 1], [minutes, 1], [seconds, 100]],
    ref: ref
  };
}

module.exports = {
  modifyExif
};
