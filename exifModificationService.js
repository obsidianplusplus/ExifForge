const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const piexif = require('piexifjs');

/**
 * 修改图片文件中的 EXIF 数据
 * @param {string} imagePath - 原始图片路径
 * @param {Object} modifications - 要应用的 EXIF 修改
 * @param {Object} options - 处理选项
 * @param {boolean} options.lossless - 无损修改（仅 JPEG 输出有效）
 * @param {number}  options.quality  - 输出质量 1-100
 * @param {string}  options.format   - 输出格式: jpeg | png | webp | heic
 * @returns {Promise<string>} - 修改后图片的路径
 */
async function modifyExif(imagePath, modifications, options = {}) {
  try {
    const imageBuffer = fs.readFileSync(imagePath);
    const { lossless = false, quality = 95, format = 'jpeg' } = options;
    const validQuality = Math.max(1, Math.min(100, quality));
    const isJpeg = imageBuffer[0] === 0xFF && imageBuffer[1] === 0xD8;

    // 生成输出路径
    const ext = path.extname(imagePath);
    const basename = path.basename(imagePath, ext);
    const outputPath = path.join('downloads', `modified_${basename}${formatToExtension(format)}`);

    // piexifjs 只支持 JPEG；非 JPEG 先转成 JPEG 用于读写 EXIF
    const jpegSource = isJpeg
      ? imageBuffer
      : await sharp(imageBuffer).jpeg({ quality: 95 }).toBuffer();

    // 读取原始 EXIF（失败则新建空结构）
    let exifObj = {};
    try {
      exifObj = piexif.load(jpegSource.toString('binary'));
    } catch (e) {
      exifObj = { '0th': {}, 'Exif': {}, 'GPS': {}, 'Interop': {}, '1st': {}, thumbnail: null };
    }

    // 应用修改
    applyModifications(exifObj, modifications);

    const exifBytes = piexif.dump(exifObj);

    if (format === 'jpeg') {
      // JPEG 输出：先让 sharp 处理图像质量，再用 piexifjs 注入 EXIF
      // piexifjs 是最后一步，确保 sharp 的重编码不会覆盖 Exif 子IFD 字段
      let baseJpeg;
      if (lossless && isJpeg) {
        baseJpeg = imageBuffer;
      } else {
        baseJpeg = await sharp(imageBuffer).jpeg({ quality: validQuality }).toBuffer();
      }
      const newImageData = piexif.insert(exifBytes, baseJpeg.toString('binary'));
      fs.writeFileSync(outputPath, Buffer.from(newImageData, 'binary'));
    } else {
      // 非 JPEG 输出：将 EXIF 注入临时 JPEG，再用 sharp 转格式
      const withExifData = piexif.insert(exifBytes, jpegSource.toString('binary'));
      const pipeline = sharp(Buffer.from(withExifData, 'binary')).withMetadata();
      await buildOutputPipeline(pipeline, format, validQuality).toFile(outputPath);
    }

    return outputPath;
  } catch (error) {
    console.error('EXIF 修改错误:', error);
    throw new Error(`修改 EXIF 数据失败: ${error.message}`);
  }
}

function formatToExtension(format) {
  const map = { jpeg: '.jpg', jpg: '.jpg', png: '.png', webp: '.webp', avif: '.avif', heif: '.avif', heic: '.avif' };
  return map[format] || '.jpg';
}

function buildOutputPipeline(pipeline, format, quality) {
  switch (format) {
    case 'png':  return pipeline.png();
    case 'webp': return pipeline.webp({ quality });
    case 'avif':
    case 'heif':
    case 'heic': return pipeline.avif({ quality });
    default:     return pipeline.jpeg({ quality });
  }
}

/**
 * 将修改应用到 EXIF 对象
 */
function applyModifications(exifObj, modifications) {
  const tagMap = {
    // 0th IFD
    make:             { ifd: '0th',  tag: piexif.ImageIFD.Make },
    model:            { ifd: '0th',  tag: piexif.ImageIFD.Model },
    software:         { ifd: '0th',  tag: piexif.ImageIFD.Software },
    orientation:      { ifd: '0th',  tag: piexif.ImageIFD.Orientation },
    artist:           { ifd: '0th',  tag: piexif.ImageIFD.Artist },
    copyright:        { ifd: '0th',  tag: piexif.ImageIFD.Copyright },
    imageDescription: { ifd: '0th',  tag: piexif.ImageIFD.ImageDescription },

    // Exif IFD
    dateTime:         { ifd: '0th',  tag: piexif.ImageIFD.DateTime },
    dateTimeOriginal: { ifd: 'Exif', tag: piexif.ExifIFD.DateTimeOriginal },
    dateTimeDigitized:{ ifd: 'Exif', tag: piexif.ExifIFD.DateTimeDigitized },
    exposureTime:     { ifd: 'Exif', tag: piexif.ExifIFD.ExposureTime },
    fNumber:          { ifd: 'Exif', tag: piexif.ExifIFD.FNumber },
    iso:              { ifd: 'Exif', tag: piexif.ExifIFD.ISOSpeedRatings },
    focalLength:      { ifd: 'Exif', tag: piexif.ExifIFD.FocalLength },
    flash:            { ifd: 'Exif', tag: piexif.ExifIFD.Flash },
    userComment:      { ifd: 'Exif', tag: piexif.ExifIFD.UserComment },
    lensModel:        { ifd: 'Exif', tag: piexif.ExifIFD.LensModel },
    lensMake:         { ifd: 'Exif', tag: piexif.ExifIFD.LensMake },
    focalLength35mm:  { ifd: 'Exif', tag: piexif.ExifIFD.FocalLengthIn35mmFilm },
    exposureProgram:  { ifd: 'Exif', tag: piexif.ExifIFD.ExposureProgram },
    meteringMode:     { ifd: 'Exif', tag: piexif.ExifIFD.MeteringMode },
    whiteBalance:     { ifd: 'Exif', tag: piexif.ExifIFD.WhiteBalance },
    exposureMode:     { ifd: 'Exif', tag: piexif.ExifIFD.ExposureMode },
    sceneCaptureType: { ifd: 'Exif', tag: piexif.ExifIFD.SceneCaptureType },
    digitalZoomRatio: { ifd: 'Exif', tag: piexif.ExifIFD.DigitalZoomRatio },
    exposureBias:     { ifd: 'Exif', tag: piexif.ExifIFD.ExposureBiasValue }
  };

  Object.keys(modifications).forEach(key => {
    const value = modifications[key];
    if (value === null || value === undefined || value === '') return;

    const mapping = tagMap[key];
    if (mapping) {
      const formatted = formatValueForExif(key, value);
      if (formatted !== null) {
        exifObj[mapping.ifd][mapping.tag] = formatted;
      }
    }
  });

  if (modifications.gps) {
    applyGpsModifications(exifObj, modifications.gps);
  }
}

function formatValueForExif(key, value) {
  // 只对真正的日期时间字段做格式转换，不能用 includes('Time') 否则会误匹配 exposureTime
  if (key === 'dateTime' || key === 'dateTimeOriginal' || key === 'dateTimeDigitized') {
    return formatDateTimeForExif(value);
  }
  if (key === 'exposureTime') {
    if (typeof value === 'string' && value.includes('/')) {
      const parts = value.split('/');
      return [parseInt(parts[0]), parseInt(parts[1])];
    }
    return [Math.round(parseFloat(value) * 1000), 1000];
  }
  if (key === 'fNumber')         return [Math.round(parseFloat(value) * 100), 100];
  if (key === 'focalLength')     return [Math.round(parseFloat(value) * 1000), 1000];
  if (key === 'iso')             return parseInt(value);
  if (key === 'orientation')     return parseInt(value);
  if (key === 'flash')           return parseInt(value);
  if (key === 'focalLength35mm') return parseInt(value);
  if (['exposureProgram', 'meteringMode', 'whiteBalance', 'exposureMode', 'sceneCaptureType'].includes(key))
    return parseInt(value);
  if (key === 'digitalZoomRatio') return [Math.round(parseFloat(value) * 100), 100];
  if (key === 'exposureBias')     return [Math.round(parseFloat(value) * 100), 100];
  return value.toString();
}

function formatDateTimeForExif(value) {
  try {
    if (/^\d{4}:\d{2}:\d{2} \d{2}:\d{2}:\d{2}$/.test(value)) return value;
    const date = new Date(value);
    if (isNaN(date.getTime())) return value;
    const year    = date.getFullYear();
    const month   = String(date.getMonth() + 1).padStart(2, '0');
    const day     = String(date.getDate()).padStart(2, '0');
    const hours   = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return `${year}:${month}:${day} ${hours}:${minutes}:${seconds}`;
  } catch (e) { return value; }
}

function applyGpsModifications(exifObj, gps) {
  exifObj.GPS = exifObj.GPS || {};
  if (gps.latitude !== undefined && gps.longitude !== undefined) {
    const lat = convertToDegreesMinutesSeconds(gps.latitude, true);
    const lon = convertToDegreesMinutesSeconds(gps.longitude, false);
    exifObj.GPS[piexif.GPSIFD.GPSLatitude]     = lat.dms;
    exifObj.GPS[piexif.GPSIFD.GPSLatitudeRef]  = lat.ref;
    exifObj.GPS[piexif.GPSIFD.GPSLongitude]    = lon.dms;
    exifObj.GPS[piexif.GPSIFD.GPSLongitudeRef] = lon.ref;
    exifObj.GPS[piexif.GPSIFD.GPSVersionID]    = [2, 3, 0, 0];
    exifObj.GPS[piexif.GPSIFD.GPSMapDatum]     = 'WGS-84';
    exifObj.GPS[piexif.GPSIFD.GPSStatus]       = 'A';
    exifObj.GPS[piexif.GPSIFD.GPSMeasureMode]  = '3';
    if (gps.altitude !== undefined) {
      exifObj.GPS[piexif.GPSIFD.GPSAltitude]    = [Math.round(Math.abs(gps.altitude) * 100), 100];
      exifObj.GPS[piexif.GPSIFD.GPSAltitudeRef] = gps.altitude >= 0 ? 0 : 1;
    }
  }
}

function convertToDegreesMinutesSeconds(decimal, isLatitude = true) {
  const absolute = Math.abs(decimal);
  const degrees  = Math.floor(absolute);
  const minutesDecimal = (absolute - degrees) * 60;
  const minutes  = Math.floor(minutesDecimal);
  const seconds  = Math.round((minutesDecimal - minutes) * 60 * 100);
  const ref = isLatitude ? (decimal >= 0 ? 'N' : 'S') : (decimal >= 0 ? 'E' : 'W');
  return { dms: [[degrees, 1], [minutes, 1], [seconds, 100]], ref };
}

module.exports = { modifyExif };
