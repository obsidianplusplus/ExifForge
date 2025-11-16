// 全局状态
let currentImageData = null;
let originalExifData = null;
let gpsMap = null;
let gpsMarker = null;

// DOM 元素
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const selectFileBtn = document.getElementById('selectFileBtn');
const message = document.getElementById('message');
const loading = document.getElementById('loading');
const mainContent = document.getElementById('mainContent');
const previewImage = document.getElementById('previewImage');
const imageInfo = document.getElementById('imageInfo');
const exifDisplay = document.getElementById('exifDisplay');
const exifForm = document.getElementById('exifForm');
const resetBtn = document.getElementById('resetBtn');

// GPS 地图组件
class GPSMapComponent {
    constructor() {
        this.map = null;
        this.marker = null;
        this.defaultCenter = [39.9042, 116.4074]; // 北京
        this.defaultZoom = 10;
    }

    init() {
        try {
            const mapContainer = document.getElementById('gpsMap');
            if (!mapContainer) {
                console.error('GPS地图容器未找到');
                return;
            }
            
            // 检查容器是否可见
            const rect = mapContainer.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) {
                console.warn('GPS地图容器尺寸为0，可能不可见');
            }
            
            // 初始化地图
            this.map = L.map('gpsMap').setView(this.defaultCenter, this.defaultZoom);
            
            // 添加瓦片图层 (OpenStreetMap)
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap 贡献者',
                maxZoom: 19
            }).addTo(this.map);
            
            console.log('GPS地图初始化成功');
        } catch (error) {
            console.error('GPS地图初始化失败:', error);
            return;
        }
        
        // 添加地图点击事件
        this.map.on('click', (e) => {
            this.setLocation(e.latlng.lat, e.latlng.lng);
        });
        
        // 添加定位按钮处理器
        const locateBtn = document.getElementById('locateBtn');
        if (locateBtn) {
            locateBtn.addEventListener('click', () => {
                this.getCurrentLocation();
            });
        }
        
        // 添加输入字段监听器
        const latInput = document.getElementById('gpsLatitude');
        const lngInput = document.getElementById('gpsLongitude');
        
        if (latInput && lngInput) {
            latInput.addEventListener('change', () => {
                this.updateMarkerFromInputs();
            });
            lngInput.addEventListener('change', () => {
                this.updateMarkerFromInputs();
            });
        }
        
        gpsMap = this;
    }

    setLocation(lat, lng) {
        // 更新输入字段
        document.getElementById('gpsLatitude').value = lat.toFixed(6);
        document.getElementById('gpsLongitude').value = lng.toFixed(6);
        
        // 更新或创建标记
        if (this.marker) {
            this.marker.setLatLng([lat, lng]);
        } else {
            this.marker = L.marker([lat, lng], {
                draggable: true
            }).addTo(this.map);
            
            // 添加拖拽事件
            this.marker.on('dragend', (e) => {
                const position = e.target.getLatLng();
                this.setLocation(position.lat, position.lng);
            });
        }
        
        // 将地图中心设置为标记位置
        this.map.setView([lat, lng], this.map.getZoom());
    }

    updateMarkerFromInputs() {
        const lat = parseFloat(document.getElementById('gpsLatitude').value);
        const lng = parseFloat(document.getElementById('gpsLongitude').value);
        
        if (!isNaN(lat) && !isNaN(lng) && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180) {
            this.setLocation(lat, lng);
        }
    }

    getCurrentLocation() {
        if ('geolocation' in navigator) {
            showLoading(true);
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    showLoading(false);
                    this.setLocation(position.coords.latitude, position.coords.longitude);
                    
                    // 如果可用，设置海拔
                    if (position.coords.altitude) {
                        document.getElementById('gpsAltitude').value = position.coords.altitude.toFixed(1);
                    }
                    
                    showMessage('success', '已获取当前位置');
                },
                (error) => {
                    showLoading(false);
                    let errorMsg = '无法获取位置';
                    switch(error.code) {
                        case error.PERMISSION_DENIED:
                            errorMsg = '位置权限被拒绝';
                            break;
                        case error.POSITION_UNAVAILABLE:
                            errorMsg = '位置信息不可用';
                            break;
                        case error.TIMEOUT:
                            errorMsg = '获取位置超时';
                            break;
                    }
                    showMessage('error', errorMsg);
                }
            );
        } else {
            showMessage('error', '浏览器不支持地理定位');
        }
    }

    clearMarker() {
        if (this.marker) {
            this.map.removeLayer(this.marker);
            this.marker = null;
        }
    }

    loadFromExif(gpsData) {
        if (gpsData && gpsData.latitude && gpsData.longitude) {
            this.setLocation(gpsData.latitude, gpsData.longitude);
        }
    }
    
    // 重新调整地图尺寸
    resizeMap() {
        if (this.map) {
            setTimeout(() => {
                this.map.invalidateSize();
                console.log('GPS地图尺寸已重新调整');
            }, 100);
        } else {
            console.warn('地图未初始化，尝试重新初始化');
            this.init();
        }
    }
}

// 文件上传组件
class FileUploadComponent {
    constructor() {
        this.init();
    }

    init() {
        // 点击选择文件
        selectFileBtn.addEventListener('click', () => {
            fileInput.click();
        });

        uploadArea.addEventListener('click', (e) => {
            if (e.target !== selectFileBtn) {
                fileInput.click();
            }
        });

        // 文件输入变化
        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                this.handleFile(file);
            }
        });

        // 拖拽上传
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('drag-over');
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('drag-over');
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('drag-over');
            
            const file = e.dataTransfer.files[0];
            if (file) {
                this.handleFile(file);
            }
        });
    }

    handleFile(file) {
        // 验证文件
        if (!this.validateFile(file)) {
            return;
        }

        // 上传文件
        this.uploadFile(file);
    }

    validateFile(file) {
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/tiff'];
        const maxSize = 10 * 1024 * 1024; // 10MB

        if (!allowedTypes.includes(file.type)) {
            showMessage('error', '不支持的文件格式。请上传 JPEG、PNG 或 TIFF 图片。');
            return false;
        }

        if (file.size > maxSize) {
            showMessage('error', '文件太大。最大支持 10MB。');
            return false;
        }

        return true;
    }

    async uploadFile(file) {
        const formData = new FormData();
        formData.append('image', file);

        showLoading(true);
        hideMessage();

        try {
            const response = await fetch('/api/upload', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                showMessage('success', data.message);
                currentImageData = data;
                originalExifData = { ...data.exifData };
                
                // 显示图片和 EXIF 数据
                displayImage(data);
                displayExifData(data.exifData);
                populateForm(data.exifData);
                
                // 显示主要内容
                mainContent.style.display = 'grid';
                
                // 初始化GPS地图（现在容器可见了）
                initializeGPSMapWhenNeeded();
            } else {
                showMessage('error', data.error || '上传失败');
            }
        } catch (error) {
            console.error('上传错误:', error);
            showMessage('error', '上传失败：' + error.message);
        } finally {
            showLoading(false);
        }
    }
}

// 输出选项设置
function setupOutputOptions() {
    const losslessCheckbox = document.getElementById('lossless');
    const qualitySlider = document.getElementById('quality');
    const qualityValue = document.getElementById('qualityValue');
    const qualityRow = document.getElementById('qualityRow');
    
    if (!losslessCheckbox || !qualitySlider || !qualityValue || !qualityRow) {
        return;
    }
    
    // 质量滑块值更新
    qualitySlider.addEventListener('input', () => {
        qualityValue.textContent = qualitySlider.value;
    });
    
    // 无损选项切换
    losslessCheckbox.addEventListener('change', () => {
        if (losslessCheckbox.checked) {
            qualityRow.style.opacity = '0.5';
            qualityRow.style.pointerEvents = 'none';
        } else {
            qualityRow.style.opacity = '1';
            qualityRow.style.pointerEvents = 'auto';
        }
    });
}

// 初始化上传组件
const fileUpload = new FileUploadComponent();

// 延迟初始化GPS地图，直到需要时才创建
function initializeGPSMapWhenNeeded() {
    if (!window.gpsMapComponent && document.getElementById('gpsMap')) {
        // 确保地图容器可见
        const mainContent = document.getElementById('mainContent');
        if (mainContent && mainContent.style.display !== 'none') {
            setTimeout(() => {
                const gpsMapComponent = new GPSMapComponent();
                gpsMapComponent.init();
                window.gpsMapComponent = gpsMapComponent;
                
                // 强制重新计算地图尺寸
                setTimeout(() => {
                    if (gpsMapComponent.map) {
                        gpsMapComponent.map.invalidateSize();
                    }
                }, 100);
            }, 200);
        }
    }
}

// 强制重新初始化GPS地图（调试用）
function forceReinitializeGPSMap() {
    if (window.gpsMapComponent && window.gpsMapComponent.map) {
        window.gpsMapComponent.map.remove();
    }
    window.gpsMapComponent = null;
    initializeGPSMapWhenNeeded();
}

// 设置地图容器可见性观察器
function setupMapVisibilityObserver() {
    const mapContainer = document.getElementById('gpsMap');
    if (!mapContainer || !window.IntersectionObserver) {
        return;
    }
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.intersectionRatio > 0) {
                // 地图容器变为可见时，确保地图正确初始化
                setTimeout(() => {
                    if (!window.gpsMapComponent) {
                        initializeGPSMapWhenNeeded();
                    } else if (window.gpsMapComponent.map) {
                        window.gpsMapComponent.map.invalidateSize();
                    }
                }, 100);
            }
        });
    }, {
        threshold: 0.1
    });
    
    observer.observe(mapContainer);
}

// DOM 准备就绪时设置基础功能
document.addEventListener('DOMContentLoaded', () => {
    
    // 添加 EXIF 部分切换功能
    const exifSection = document.querySelector('.exif-section');
    if (exifSection) {
        const header = exifSection.querySelector('h2');
        if (header) {
            header.addEventListener('click', () => {
                exifSection.classList.toggle('collapsed');
            });
        }
    }
    
    // 添加输出选项事件监听器
    setupOutputOptions();
    
    // 添加地图容器可见性观察器
    setupMapVisibilityObserver();
});

// 图片预览组件
function displayImage(data) {
    // 显示图片
    previewImage.src = data.imageUrl;
    previewImage.alt = data.originalName;

    // 显示图片信息
    const sizeInMB = (data.size / (1024 * 1024)).toFixed(2);
    imageInfo.innerHTML = `
        <strong>文件名：</strong> ${data.originalName}<br>
        <strong>大小：</strong> ${sizeInMB} MB
    `;
}

function clearImage() {
    previewImage.src = '';
    imageInfo.innerHTML = '';
}

// EXIF 显示组件
function displayExifData(exifData) {
    if (!exifData || Object.keys(exifData).length === 0 || exifData.warning) {
        exifDisplay.innerHTML = '<p class="no-data">暂无 EXIF 数据</p>';
        return;
    }

    // 按类别分组 EXIF 数据
    const categories = groupExifByCategory(exifData);
    
    let html = '';
    
    for (const [categoryName, items] of Object.entries(categories)) {
        if (items.length > 0) {
            html += `<div class="exif-category">`;
            html += `<h4>${categoryName}</h4>`;
            
            items.forEach(item => {
                html += `
                    <div class="exif-item">
                        <span class="exif-label">${item.label}</span>
                        <span class="exif-value">${item.value}</span>
                    </div>
                `;
            });
            
            html += `</div>`;
        }
    }
    
    exifDisplay.innerHTML = html || '<p class="no-data">暂无 EXIF 数据</p>';
}

function groupExifByCategory(exifData) {
    const categories = {
        '基本信息': [],
        '日期和时间': [],
        '相机设置': [],
        '图片属性': [],
        '作者信息': [],
        '描述': [],
        'GPS 信息': []
    };

    // 基本信息
    if (exifData.make) categories['基本信息'].push({ label: '制造商', value: exifData.make });
    if (exifData.model) categories['基本信息'].push({ label: '型号', value: exifData.model });
    if (exifData.software) categories['基本信息'].push({ label: '软件', value: exifData.software });

    // 日期和时间
    if (exifData.dateTime) categories['日期和时间'].push({ label: '修改日期', value: exifData.dateTime });
    if (exifData.dateTimeOriginal) categories['日期和时间'].push({ label: '拍摄日期', value: exifData.dateTimeOriginal });
    if (exifData.dateTimeDigitized) categories['日期和时间'].push({ label: '数字化日期', value: exifData.dateTimeDigitized });

    // 相机设置
    if (exifData.exposureTime) categories['相机设置'].push({ label: '曝光时间', value: exifData.exposureTime });
    if (exifData.fNumber) categories['相机设置'].push({ label: '光圈', value: `f/${exifData.fNumber}` });
    if (exifData.iso) categories['相机设置'].push({ label: 'ISO', value: exifData.iso });
    if (exifData.focalLength) categories['相机设置'].push({ label: '焦距', value: `${exifData.focalLength}mm` });
    if (exifData.flash) categories['相机设置'].push({ label: '闪光灯', value: exifData.flash });

    // 图片属性
    if (exifData.width) categories['图片属性'].push({ label: '宽度', value: `${exifData.width}px` });
    if (exifData.height) categories['图片属性'].push({ label: '高度', value: `${exifData.height}px` });
    if (exifData.orientation) categories['图片属性'].push({ label: '方向', value: exifData.orientation });

    // 作者信息
    if (exifData.artist) categories['作者信息'].push({ label: '摄影师', value: exifData.artist });
    if (exifData.copyright) categories['作者信息'].push({ label: '版权', value: exifData.copyright });

    // 描述
    if (exifData.imageDescription) categories['描述'].push({ label: '图片描述', value: exifData.imageDescription });
    if (exifData.userComment) categories['描述'].push({ label: '用户备注', value: exifData.userComment });

    // GPS 信息
    if (exifData.gps) {
        if (exifData.gps.latitude) categories['GPS 信息'].push({ label: '纬度', value: exifData.gps.latitude });
        if (exifData.gps.longitude) categories['GPS 信息'].push({ label: '经度', value: exifData.gps.longitude });
        if (exifData.gps.altitude) categories['GPS 信息'].push({ label: '海拔', value: `${exifData.gps.altitude}m` });
    }

    return categories;
}

// EXIF 编辑器组件
function populateForm(exifData) {
    // 首先清空表单
    exifForm.reset();

    if (!exifData || exifData.warning) {
        return;
    }

    // 填充表单字段
    if (exifData.make) document.getElementById('make').value = exifData.make;
    if (exifData.model) document.getElementById('model').value = exifData.model;
    if (exifData.software) document.getElementById('software').value = exifData.software;
    
    // 日期和时间字段 - 转换为 datetime-local 格式
    if (exifData.dateTime) {
        document.getElementById('dateTime').value = convertToDateTimeLocal(exifData.dateTime);
    }
    if (exifData.dateTimeOriginal) {
        document.getElementById('dateTimeOriginal').value = convertToDateTimeLocal(exifData.dateTimeOriginal);
    }
    
    // 相机设置
    if (exifData.iso) document.getElementById('iso').value = exifData.iso;
    if (exifData.fNumber) document.getElementById('fNumber').value = exifData.fNumber;
    if (exifData.focalLength) document.getElementById('focalLength').value = exifData.focalLength;
    if (exifData.exposureTime) document.getElementById('exposureTime').value = exifData.exposureTime;
    
    // 作者信息
    if (exifData.artist) document.getElementById('artist').value = exifData.artist;
    if (exifData.copyright) document.getElementById('copyright').value = exifData.copyright;
    
    // 描述
    if (exifData.imageDescription) document.getElementById('imageDescription').value = exifData.imageDescription;
    if (exifData.userComment) document.getElementById('userComment').value = exifData.userComment;
    
    // GPS 信息
    if (exifData.gps) {
        if (exifData.gps.latitude) document.getElementById('gpsLatitude').value = exifData.gps.latitude;
        if (exifData.gps.longitude) document.getElementById('gpsLongitude').value = exifData.gps.longitude;
        if (exifData.gps.altitude) document.getElementById('gpsAltitude').value = exifData.gps.altitude;
        
        // 更新地图标记
        if (window.gpsMapComponent) {
            window.gpsMapComponent.loadFromExif(exifData.gps);
            // 确保地图尺寸正确
            window.gpsMapComponent.resizeMap();
        }
    }
}

function convertToDateTimeLocal(dateString) {
    try {
        // 处理 EXIF 格式: "YYYY:MM:DD HH:MM:SS" 或 ISO 格式
        let date;
        if (dateString.includes(':') && !dateString.includes('T')) {
            // EXIF 格式
            const parts = dateString.split(' ');
            const datePart = parts[0].replace(/:/g, '-');
            const timePart = parts[1] || '00:00:00';
            date = new Date(`${datePart}T${timePart}`);
        } else {
            date = new Date(dateString);
        }
        
        if (isNaN(date.getTime())) {
            return '';
        }
        
        // 格式化为 datetime-local 输入格式: YYYY-MM-DDTHH:MM
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        
        return `${year}-${month}-${day}T${hours}:${minutes}`;
    } catch (e) {
        return '';
    }
}

function getFormData() {
    const formData = {};
    
    // 获取所有表单字段
    const fields = [
        'make', 'model', 'software',
        'dateTime', 'dateTimeOriginal',
        'iso', 'fNumber', 'focalLength', 'exposureTime',
        'artist', 'copyright',
        'imageDescription', 'userComment'
    ];
    
    // GPS 字段
    const gpsFields = ['gpsLatitude', 'gpsLongitude', 'gpsAltitude'];
    
    fields.forEach(field => {
        const element = document.getElementById(field);
        if (element && element.value.trim() !== '') {
            let value = element.value.trim();
            
            // 将 datetime-local 转换为 EXIF 格式
            if (field.includes('date') || field.includes('Date') || field.includes('Time')) {
                value = convertFromDateTimeLocal(value);
            }
            
            formData[field] = value;
        }
    });
    
    // 单独处理 GPS 数据
    const gpsData = {};
    gpsFields.forEach(field => {
        const element = document.getElementById(field);
        if (element && element.value.trim() !== '') {
            const value = parseFloat(element.value.trim());
            if (!isNaN(value)) {
                const gpsKey = field.replace('gps', '').toLowerCase();
                gpsData[gpsKey] = value;
            }
        }
    });
    
    if (Object.keys(gpsData).length > 0) {
        formData.gps = gpsData;
    }
    
    return formData;
}

function getOutputOptions() {
    const losslessCheckbox = document.getElementById('lossless');
    const qualitySlider = document.getElementById('quality');
    
    return {
        lossless: losslessCheckbox ? losslessCheckbox.checked : false,
        quality: qualitySlider ? parseInt(qualitySlider.value) : 95
    };
}

function convertFromDateTimeLocal(dateTimeLocal) {
    try {
        const date = new Date(dateTimeLocal);
        if (isNaN(date.getTime())) {
            return dateTimeLocal;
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
        return dateTimeLocal;
    }
}

function validateFormInput(field, value) {
    // 基本验证
    if (field === 'iso') {
        const iso = parseInt(value);
        if (isNaN(iso) || iso < 0 || iso > 102400) {
            return { valid: false, message: 'ISO 值应在 0-102400 之间' };
        }
    }
    
    if (field === 'fNumber') {
        const fNumber = parseFloat(value);
        if (isNaN(fNumber) || fNumber < 0 || fNumber > 100) {
            return { valid: false, message: '光圈值应在 0-100 之间' };
        }
    }
    
    if (field === 'focalLength') {
        const focalLength = parseFloat(value);
        if (isNaN(focalLength) || focalLength < 0 || focalLength > 2000) {
            return { valid: false, message: '焦距应在 0-2000mm 之间' };
        }
    }
    
    if (field === 'gpsLatitude') {
        const lat = parseFloat(value);
        if (isNaN(lat) || lat < -90 || lat > 90) {
            return { valid: false, message: '纬度应在 -90 到 90 之间' };
        }
    }
    
    if (field === 'gpsLongitude') {
        const lon = parseFloat(value);
        if (isNaN(lon) || lon < -180 || lon > 180) {
            return { valid: false, message: '经度应在 -180 到 180 之间' };
        }
    }
    
    if (field === 'gpsAltitude') {
        const alt = parseFloat(value);
        if (isNaN(alt)) {
            return { valid: false, message: '海拔必须是数字' };
        }
    }
    
    return { valid: true };
}

// 重置按钮处理器
resetBtn.addEventListener('click', () => {
    if (originalExifData) {
        populateForm(originalExifData);
        showMessage('success', '已重置为原始值');
        
        // 如果没有 GPS 数据，清除地图标记
        if (window.gpsMapComponent && (!originalExifData.gps || !originalExifData.gps.latitude)) {
            window.gpsMapComponent.clearMarker();
        }
    }
});

// 保存和下载功能
exifForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    if (!currentImageData) {
        showMessage('error', '请先上传图片');
        return;
    }
    
    // 获取表单数据和输出选项
    const modifications = getFormData();
    const options = getOutputOptions();
    
    // 验证修改数据
    let validationError = null;
    for (const [field, value] of Object.entries(modifications)) {
        const validation = validateFormInput(field, value);
        if (!validation.valid) {
            validationError = validation.message;
            break;
        }
    }
    
    if (validationError) {
        showMessage('error', validationError);
        return;
    }
    
    // 显示加载状态
    showLoading(true);
    hideMessage();
    
    try {
        const response = await fetch('/api/modify-exif', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                imageId: currentImageData.imageId,
                filename: currentImageData.filename,
                modifications: modifications,
                options: options
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            showMessage('success', data.message);
            
            // 触发下载
            const downloadUrl = `/api/download/${data.filename}`;
            const link = document.createElement('a');
            link.href = downloadUrl;
            link.download = data.filename;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            // 显示成功消息和下载链接
            setTimeout(() => {
                showMessage('success', `
                    ${data.message}<br>
                    <a href="${downloadUrl}" download="${data.filename}" style="color: #155724; text-decoration: underline;">
                        点击这里再次下载
                    </a>
                `);
            }, 500);
        } else {
            showMessage('error', data.error || '保存失败');
        }
    } catch (error) {
        console.error('保存错误:', error);
        showMessage('error', '保存失败：' + error.message);
    } finally {
        showLoading(false);
    }
});

// 错误处理和用户反馈的工具函数

function showMessage(type, text) {
    message.className = `message ${type}`;
    message.innerHTML = text;
    message.style.display = 'block';
    
    // 成功消息5秒后自动隐藏
    if (type === 'success') {
        setTimeout(() => {
            hideMessage();
        }, 5000);
    }
}

function hideMessage() {
    message.style.display = 'none';
    message.className = 'message';
}

function showLoading(show) {
    if (show) {
        loading.classList.add('show');
    } else {
        loading.classList.remove('show');
    }
}

// 全局错误处理器
window.addEventListener('error', (event) => {
    console.error('全局错误:', event.error);
    showMessage('error', '发生了一个错误，请刷新页面重试');
});

// 处理未捕获的 Promise 拒绝
window.addEventListener('unhandledrejection', (event) => {
    console.error('未处理的 Promise 拒绝:', event.reason);
    showMessage('error', '操作失败，请重试');
});
