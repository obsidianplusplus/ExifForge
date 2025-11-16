const fs = require('fs');
const path = require('path');

/**
 * 清理目录中的旧文件
 * @param {string} directory - 要清理的目录
 * @param {number} maxAgeHours - 文件最大保存时间（小时）
 */
function cleanupOldFiles(directory, maxAgeHours = 1) {
  try {
    if (!fs.existsSync(directory)) {
      return;
    }

    const files = fs.readdirSync(directory);
    const now = Date.now();
    const maxAge = maxAgeHours * 60 * 60 * 1000; // 将小时转换为毫秒
    let deletedCount = 0;

    files.forEach(file => {
      // 跳过 .gitkeep 文件
      if (file === '.gitkeep') {
        return;
      }

      const filePath = path.join(directory, file);
      
      try {
        const stats = fs.statSync(filePath);
        const fileAge = now - stats.mtimeMs;

        if (fileAge > maxAge) {
          fs.unlinkSync(filePath);
          deletedCount++;
          console.log(`已删除旧文件: ${file}`);
        }
      } catch (err) {
        console.error(`处理文件 ${file} 时出错:`, err.message);
      }
    });

    if (deletedCount > 0) {
      console.log(`清理完成: 从 ${directory} 删除了 ${deletedCount} 个文件`);
    }
  } catch (error) {
    console.error(`清理 ${directory} 时出错:`, error.message);
  }
}

/**
 * 启动定期清理任务
 * @param {number} intervalHours - 清理间隔（小时）
 * @param {number} maxAgeHours - 文件最大保存时间（小时）
 */
function startPeriodicCleanup(intervalHours = 1, maxAgeHours = 1) {
  // 启动时立即运行清理
  console.log('启动文件清理服务...');
  cleanupOldFiles('uploads', maxAgeHours);
  cleanupOldFiles('downloads', maxAgeHours);

  // 安排定期清理
  const intervalMs = intervalHours * 60 * 60 * 1000;
  setInterval(() => {
    console.log('运行定时清理...');
    cleanupOldFiles('uploads', maxAgeHours);
    cleanupOldFiles('downloads', maxAgeHours);
  }, intervalMs);

  console.log(`清理服务已启动。每 ${intervalHours} 小时运行一次，删除超过 ${maxAgeHours} 小时的文件`);
}

module.exports = {
  cleanupOldFiles,
  startPeriodicCleanup
};
