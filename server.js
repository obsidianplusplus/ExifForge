const express = require('express');
const path = require('path');
const fs = require('fs');
const multer = require('multer');
const crypto = require('crypto');
const { extractExif } = require('./exifService');
const { modifyExif } = require('./exifModificationService');
const { startPeriodicCleanup } = require('./cleanupService');

const app = express();
const PORT = process.env.PORT || 3000;

// 确保必需的目录存在
const dirs = ['uploads', 'downloads', 'public'];
dirs.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// 中间件
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// CORS 配置（开发环境允许所有来源）
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

// 提供静态文件服务
app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));
app.use('/downloads', express.static('downloads'));

// 配置 multer 文件上传
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    // 生成唯一文件名
    const uniqueId = crypto.randomBytes(16).toString('hex');
    const ext = path.extname(file.originalname);
    cb(null, `${uniqueId}${ext}`);
  }
});

// 文件过滤器，验证图片类型
const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/tiff'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('无效的文件类型。仅支持 JPEG、PNG 和 TIFF 图片。'), false);
  }
};

// Multer 配置
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 50 * 1024 * 1024 // 50MB 限制
  }
});

// 基本路由
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API 路由
// 上传端点
app.post('/api/upload', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: '未上传文件'
      });
    }

    const imageId = path.parse(req.file.filename).name;
    const imageUrl = `/uploads/${req.file.filename}`;
    const imagePath = req.file.path;

    // 提取 EXIF 数据
    let exifData = {};
    try {
      exifData = await extractExif(imagePath);
    } catch (exifError) {
      console.error('EXIF 提取错误:', exifError);
      // 继续处理，不包含 EXIF 数据
      exifData = { warning: '无法提取 EXIF 数据' };
    }

    res.json({
      success: true,
      imageId: imageId,
      imageUrl: imageUrl,
      filename: req.file.filename,
      originalName: req.file.originalname,
      size: req.file.size,
      exifData: exifData,
      message: '图片上传成功'
    });
  } catch (error) {
    console.error('上传错误:', error);
    res.status(500).json({
      success: false,
      error: error.message || '上传失败'
    });
  }
});

// 下载端点
app.get('/api/download/:filename', (req, res) => {
  try {
    const filename = req.params.filename;
    const filePath = path.join(__dirname, 'downloads', filename);
    
    // 检查文件是否存在
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        success: false,
        error: '文件未找到'
      });
    }
    
    // 根据扩展名设置正确的 MIME 类型
    const mimeMap = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.avif': 'image/avif', '.heic': 'image/heic', '.heif': 'image/heif' };
    const fileExt = path.extname(filename).toLowerCase();
    const contentType = mimeMap[fileExt] || 'application/octet-stream';
    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    
    // 发送文件
    res.sendFile(filePath);
  } catch (error) {
    console.error('下载错误:', error);
    res.status(500).json({
      success: false,
      error: '文件下载失败'
    });
  }
});

// 修改 EXIF 端点
app.post('/api/modify-exif', async (req, res) => {
  try {
    const { imageId, filename, modifications, options = {} } = req.body;
    
    if (!filename || !modifications) {
      return res.status(400).json({
        success: false,
        error: '缺少必需字段：filename 和 modifications'
      });
    }
    
    // 验证修改数据
    if (typeof modifications !== 'object') {
      return res.status(400).json({
        success: false,
        error: '修改数据必须是对象类型'
      });
    }
    
    // 验证选项数据
    if (typeof options !== 'object') {
      return res.status(400).json({
        success: false,
        error: '选项数据必须是对象类型'
      });
    }
    
    // 获取原始图片路径
    const imagePath = path.join('uploads', filename);
    
    // 检查文件是否存在
    if (!fs.existsSync(imagePath)) {
      return res.status(404).json({
        success: false,
        error: '图片文件未找到'
      });
    }
    
    // 修改 EXIF 数据
    const modifiedImagePath = await modifyExif(imagePath, modifications, options);
    const modifiedFilename = path.basename(modifiedImagePath);
    const downloadUrl = `/downloads/${modifiedFilename}`;
    
    res.json({
      success: true,
      downloadUrl: downloadUrl,
      filename: modifiedFilename,
      message: 'EXIF 数据修改成功'
    });
  } catch (error) {
    console.error('EXIF 修改错误:', error);
    res.status(500).json({
      success: false,
      error: error.message || '修改 EXIF 数据失败'
    });
  }
});

// 错误处理中间件
app.use((err, req, res, next) => {
  console.error('错误:', err);
  res.status(500).json({
    success: false,
    error: err.message || '内部服务器错误'
  });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
  console.log(`上传目录: ${path.join(__dirname, 'uploads')}`);
  console.log(`下载目录: ${path.join(__dirname, 'downloads')}`);
  
  // 启动清理服务（每1小时运行一次，删除超过1小时的文件）
  startPeriodicCleanup(1, 1);
});
