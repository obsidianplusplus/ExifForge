// ============================================================
// 设备预设数据库（真实 EXIF 参数）
// ============================================================
const DEVICE_PRESETS = [
  {
    id: 'apple', brand: 'Apple',
    models: [
      {
        id: 'iphone17promax', name: 'iPhone 17 Pro Max',
        make: 'Apple', model: 'iPhone 17 Pro Max', software: '19.0',
        lenses: [
          { id: 'main',      name: '主摄 1x · 24mm',    focalLength: 6.765, focalLength35mm: 24,  fNumber: 1.78, iso: 32, exposureTime: '1/2000', lensMake: 'Apple', lensModel: 'iPhone 17 Pro Max back triple camera 6.765mm f/1.78', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 0.5x · 13mm', focalLength: 2.22,  focalLength35mm: 13,  fNumber: 2.2,  iso: 64, exposureTime: '1/1000', lensMake: 'Apple', lensModel: 'iPhone 17 Pro Max back triple camera 2.22mm f/2.2',  flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele5x',    name: '长焦 5x · 120mm',   focalLength: 9.0,   focalLength35mm: 120, fNumber: 2.8,  iso: 64, exposureTime: '1/1000', lensMake: 'Apple', lensModel: 'iPhone 17 Pro Max back triple camera 9mm f/2.8',      flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'iphone16promax', name: 'iPhone 16 Pro Max',
        make: 'Apple', model: 'iPhone 16 Pro Max', software: '18.3.2',
        lenses: [
          { id: 'main',      name: '主摄 1x · 24mm',    focalLength: 6.765, focalLength35mm: 24,  fNumber: 1.78, iso: 32, exposureTime: '1/2000', lensMake: 'Apple', lensModel: 'iPhone 16 Pro Max back triple camera 6.765mm f/1.78', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 0.5x · 13mm', focalLength: 2.22,  focalLength35mm: 13,  fNumber: 2.2,  iso: 64, exposureTime: '1/1000', lensMake: 'Apple', lensModel: 'iPhone 16 Pro Max back triple camera 2.22mm f/2.2',  flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele5x',    name: '长焦 5x · 120mm',   focalLength: 9.0,   focalLength35mm: 120, fNumber: 2.8,  iso: 64, exposureTime: '1/1000', lensMake: 'Apple', lensModel: 'iPhone 16 Pro Max back triple camera 9mm f/2.8',      flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'iphone16pro', name: 'iPhone 16 Pro',
        make: 'Apple', model: 'iPhone 16 Pro', software: '18.3.2',
        lenses: [
          { id: 'main',      name: '主摄 1x · 24mm',    focalLength: 6.765, focalLength35mm: 24,  fNumber: 1.78, iso: 32, exposureTime: '1/2000', lensMake: 'Apple', lensModel: 'iPhone 16 Pro back triple camera 6.765mm f/1.78', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 0.5x · 13mm', focalLength: 2.22,  focalLength35mm: 13,  fNumber: 2.2,  iso: 64, exposureTime: '1/1000', lensMake: 'Apple', lensModel: 'iPhone 16 Pro back triple camera 2.22mm f/2.2',  flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele5x',    name: '长焦 5x · 120mm',   focalLength: 9.0,   focalLength35mm: 120, fNumber: 2.8,  iso: 64, exposureTime: '1/1000', lensMake: 'Apple', lensModel: 'iPhone 16 Pro back triple camera 9mm f/2.8',      flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'iphone15promax', name: 'iPhone 15 Pro Max',
        make: 'Apple', model: 'iPhone 15 Pro Max', software: '18.3.2',
        lenses: [
          { id: 'main',      name: '主摄 1x · 24mm',    focalLength: 6.765, focalLength35mm: 24,  fNumber: 1.78, iso: 32, exposureTime: '1/2000', lensMake: 'Apple', lensModel: 'iPhone 15 Pro Max back triple camera 6.765mm f/1.78', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 0.5x · 13mm', focalLength: 2.22,  focalLength35mm: 13,  fNumber: 2.2,  iso: 64, exposureTime: '1/1000', lensMake: 'Apple', lensModel: 'iPhone 15 Pro Max back triple camera 2.22mm f/2.2',  flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele5x',    name: '长焦 5x · 120mm',   focalLength: 9.0,   focalLength35mm: 120, fNumber: 2.8,  iso: 64, exposureTime: '1/1000', lensMake: 'Apple', lensModel: 'iPhone 15 Pro Max back triple camera 9mm f/2.8',      flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'iphone15pro', name: 'iPhone 15 Pro',
        make: 'Apple', model: 'iPhone 15 Pro', software: '18.3.2',
        lenses: [
          { id: 'main',      name: '主摄 1x · 24mm',    focalLength: 6.765, focalLength35mm: 24,  fNumber: 1.78, iso: 32, exposureTime: '1/2000', lensMake: 'Apple', lensModel: 'iPhone 15 Pro back triple camera 6.765mm f/1.78', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 0.5x · 13mm', focalLength: 2.22,  focalLength35mm: 13,  fNumber: 2.2,  iso: 64, exposureTime: '1/1000', lensMake: 'Apple', lensModel: 'iPhone 15 Pro back triple camera 2.22mm f/2.2',  flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele3x',    name: '长焦 3x · 77mm',    focalLength: 7.7,   focalLength35mm: 77,  fNumber: 2.8,  iso: 50, exposureTime: '1/1250', lensMake: 'Apple', lensModel: 'iPhone 15 Pro back triple camera 7.7mm f/2.8',      flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'iphone14promax', name: 'iPhone 14 Pro Max',
        make: 'Apple', model: 'iPhone 14 Pro Max', software: '17.7.2',
        lenses: [
          { id: 'main',      name: '主摄 1x · 24mm',    focalLength: 5.7,  focalLength35mm: 24, fNumber: 1.78, iso: 50, exposureTime: '1/1000', lensMake: 'Apple', lensModel: 'iPhone 14 Pro Max back triple camera 5.7mm f/1.78', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 0.5x · 13mm', focalLength: 2.22, focalLength35mm: 13, fNumber: 2.2,  iso: 64, exposureTime: '1/1000', lensMake: 'Apple', lensModel: 'iPhone 14 Pro Max back triple camera 2.22mm f/2.2', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele3x',    name: '长焦 3x · 77mm',    focalLength: 7.7,  focalLength35mm: 77, fNumber: 2.8,  iso: 64, exposureTime: '1/500',  lensMake: 'Apple', lensModel: 'iPhone 14 Pro Max back triple camera 7.7mm f/2.8',  flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'iphone14pro', name: 'iPhone 14 Pro',
        make: 'Apple', model: 'iPhone 14 Pro', software: '17.7.2',
        lenses: [
          { id: 'main',      name: '主摄 1x · 24mm',    focalLength: 5.7,  focalLength35mm: 24, fNumber: 1.78, iso: 50, exposureTime: '1/1000', lensMake: 'Apple', lensModel: 'iPhone 14 Pro back triple camera 5.7mm f/1.78', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 0.5x · 13mm', focalLength: 2.22, focalLength35mm: 13, fNumber: 2.2,  iso: 64, exposureTime: '1/1000', lensMake: 'Apple', lensModel: 'iPhone 14 Pro back triple camera 2.22mm f/2.2', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele3x',    name: '长焦 3x · 77mm',    focalLength: 7.7,  focalLength35mm: 77, fNumber: 2.8,  iso: 64, exposureTime: '1/500',  lensMake: 'Apple', lensModel: 'iPhone 14 Pro back triple camera 7.7mm f/2.8',  flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'iphone13promax', name: 'iPhone 13 Pro Max',
        make: 'Apple', model: 'iPhone 13 Pro Max', software: '17.7.2',
        lenses: [
          { id: 'main',      name: '主摄 1x · 26mm',    focalLength: 5.1,  focalLength35mm: 26, fNumber: 1.5,  iso: 50, exposureTime: '1/1000', lensMake: 'Apple', lensModel: 'iPhone 13 Pro Max back triple camera 5.1mm f/1.5',  flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 0.5x · 13mm', focalLength: 1.55, focalLength35mm: 13, fNumber: 1.8,  iso: 50, exposureTime: '1/1000', lensMake: 'Apple', lensModel: 'iPhone 13 Pro Max back triple camera 1.55mm f/1.8', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele3x',    name: '长焦 3x · 77mm',    focalLength: 7.7,  focalLength35mm: 77, fNumber: 2.8,  iso: 64, exposureTime: '1/500',  lensMake: 'Apple', lensModel: 'iPhone 13 Pro Max back triple camera 7.7mm f/2.8',  flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'iphone13pro', name: 'iPhone 13 Pro',
        make: 'Apple', model: 'iPhone 13 Pro', software: '17.7.2',
        lenses: [
          { id: 'main',      name: '主摄 1x · 26mm',    focalLength: 5.1,  focalLength35mm: 26, fNumber: 1.5,  iso: 50, exposureTime: '1/1000', lensMake: 'Apple', lensModel: 'iPhone 13 Pro back triple camera 5.1mm f/1.5',  flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 0.5x · 13mm', focalLength: 1.55, focalLength35mm: 13, fNumber: 1.8,  iso: 50, exposureTime: '1/1000', lensMake: 'Apple', lensModel: 'iPhone 13 Pro back triple camera 1.55mm f/1.8', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele3x',    name: '长焦 3x · 77mm',    focalLength: 7.7,  focalLength35mm: 77, fNumber: 2.8,  iso: 64, exposureTime: '1/500',  lensMake: 'Apple', lensModel: 'iPhone 13 Pro back triple camera 7.7mm f/2.8',  flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'iphone13', name: 'iPhone 13',
        make: 'Apple', model: 'iPhone 13', software: '17.7.2',
        lenses: [
          { id: 'main',      name: '主摄 1x · 26mm',    focalLength: 5.1,  focalLength35mm: 26, fNumber: 1.6, iso: 50, exposureTime: '1/1000', lensMake: 'Apple', lensModel: 'iPhone 13 back dual wide camera 5.1mm f/1.6',  flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 0.5x · 13mm', focalLength: 1.55, focalLength35mm: 13, fNumber: 2.4, iso: 80, exposureTime: '1/500',  lensMake: 'Apple', lensModel: 'iPhone 13 back dual wide camera 1.55mm f/2.4', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'iphone12promax', name: 'iPhone 12 Pro Max',
        make: 'Apple', model: 'iPhone 12 Pro Max', software: '16.7.10',
        lenses: [
          { id: 'main',       name: '主摄 1x · 26mm',      focalLength: 5.1,  focalLength35mm: 26, fNumber: 1.6, iso: 64,  exposureTime: '1/500', lensMake: 'Apple', lensModel: 'iPhone 12 Pro Max back triple camera 5.1mm f/1.6',  flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide',  name: '超广角 0.5x · 13mm',  focalLength: 1.55, focalLength35mm: 13, fNumber: 2.4, iso: 100, exposureTime: '1/500', lensMake: 'Apple', lensModel: 'iPhone 12 Pro Max back triple camera 1.55mm f/2.4', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele2dot5x', name: '长焦 2.5x · 65mm',   focalLength: 6.5,  focalLength35mm: 65, fNumber: 2.2, iso: 64,  exposureTime: '1/500', lensMake: 'Apple', lensModel: 'iPhone 12 Pro Max back triple camera 6.5mm f/2.2',  flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'iphone12pro', name: 'iPhone 12 Pro',
        make: 'Apple', model: 'iPhone 12 Pro', software: '16.7.10',
        lenses: [
          { id: 'main',      name: '主摄 1x · 26mm',    focalLength: 4.2,  focalLength35mm: 26, fNumber: 1.6, iso: 64,  exposureTime: '1/500', lensMake: 'Apple', lensModel: 'iPhone 12 Pro back triple camera 4.2mm f/1.6',  flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 0.5x · 13mm', focalLength: 1.55, focalLength35mm: 13, fNumber: 2.4, iso: 100, exposureTime: '1/500', lensMake: 'Apple', lensModel: 'iPhone 12 Pro back triple camera 1.55mm f/2.4', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele2x',    name: '长焦 2x · 52mm',    focalLength: 6.0,  focalLength35mm: 52, fNumber: 2.0, iso: 50,  exposureTime: '1/500', lensMake: 'Apple', lensModel: 'iPhone 12 Pro back triple camera 6mm f/2.0',     flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'iphone12', name: 'iPhone 12',
        make: 'Apple', model: 'iPhone 12', software: '16.7.10',
        lenses: [
          { id: 'main',      name: '主摄 1x · 26mm',    focalLength: 4.2,  focalLength35mm: 26, fNumber: 1.6, iso: 64,  exposureTime: '1/500', lensMake: 'Apple', lensModel: 'iPhone 12 back dual wide camera 4.2mm f/1.6',  flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 0.5x · 13mm', focalLength: 1.55, focalLength35mm: 13, fNumber: 2.4, iso: 100, exposureTime: '1/500', lensMake: 'Apple', lensModel: 'iPhone 12 back dual wide camera 1.55mm f/2.4', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'iphone11promax', name: 'iPhone 11 Pro Max',
        make: 'Apple', model: 'iPhone 11 Pro Max', software: '16.7.10',
        lenses: [
          { id: 'main',      name: '主摄 1x · 26mm',    focalLength: 4.25, focalLength35mm: 26, fNumber: 1.8, iso: 64,  exposureTime: '1/500', lensMake: 'Apple', lensModel: 'iPhone 11 Pro Max back triple camera 4.25mm f/1.8', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 0.5x · 13mm', focalLength: 1.54, focalLength35mm: 13, fNumber: 2.4, iso: 100, exposureTime: '1/500', lensMake: 'Apple', lensModel: 'iPhone 11 Pro Max back triple camera 1.54mm f/2.4', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele2x',    name: '长焦 2x · 52mm',    focalLength: 6.0,  focalLength35mm: 52, fNumber: 2.0, iso: 50,  exposureTime: '1/500', lensMake: 'Apple', lensModel: 'iPhone 11 Pro Max back triple camera 6mm f/2.0',    flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'iphone11pro', name: 'iPhone 11 Pro',
        make: 'Apple', model: 'iPhone 11 Pro', software: '16.7.10',
        lenses: [
          { id: 'main',      name: '主摄 1x · 26mm',    focalLength: 4.25, focalLength35mm: 26, fNumber: 1.8, iso: 64,  exposureTime: '1/500', lensMake: 'Apple', lensModel: 'iPhone 11 Pro back triple camera 4.25mm f/1.8', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 0.5x · 13mm', focalLength: 1.54, focalLength35mm: 13, fNumber: 2.4, iso: 100, exposureTime: '1/500', lensMake: 'Apple', lensModel: 'iPhone 11 Pro back triple camera 1.54mm f/2.4', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele2x',    name: '长焦 2x · 52mm',    focalLength: 6.0,  focalLength35mm: 52, fNumber: 2.0, iso: 50,  exposureTime: '1/500', lensMake: 'Apple', lensModel: 'iPhone 11 Pro back triple camera 6mm f/2.0',    flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'iphone11', name: 'iPhone 11',
        make: 'Apple', model: 'iPhone 11', software: '16.7.10',
        lenses: [
          { id: 'main',      name: '主摄 1x · 26mm',    focalLength: 4.25, focalLength35mm: 26, fNumber: 1.8, iso: 64,  exposureTime: '1/500', lensMake: 'Apple', lensModel: 'iPhone 11 back dual wide camera 4.25mm f/1.8', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 0.5x · 13mm', focalLength: 1.54, focalLength35mm: 13, fNumber: 2.4, iso: 100, exposureTime: '1/500', lensMake: 'Apple', lensModel: 'iPhone 11 back dual wide camera 1.54mm f/2.4', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'iphonexsmax', name: 'iPhone XS Max',
        make: 'Apple', model: 'iPhone XS Max', software: '16.7.10',
        lenses: [
          { id: 'main',   name: '主摄 1x · 26mm',  focalLength: 4.25, focalLength35mm: 26, fNumber: 1.8, iso: 25, exposureTime: '1/500', lensMake: 'Apple', lensModel: 'iPhone XS Max back dual camera 4.25mm f/1.8', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele2x', name: '长焦 2x · 52mm',  focalLength: 6.0,  focalLength35mm: 52, fNumber: 2.4, iso: 32, exposureTime: '1/250', lensMake: 'Apple', lensModel: 'iPhone XS Max back dual camera 6mm f/2.4',    flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'iphonexs', name: 'iPhone XS',
        make: 'Apple', model: 'iPhone XS', software: '16.7.10',
        lenses: [
          { id: 'main',   name: '主摄 1x · 26mm',  focalLength: 4.25, focalLength35mm: 26, fNumber: 1.8, iso: 25, exposureTime: '1/500', lensMake: 'Apple', lensModel: 'iPhone XS back dual camera 4.25mm f/1.8', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele2x', name: '长焦 2x · 52mm',  focalLength: 6.0,  focalLength35mm: 52, fNumber: 2.4, iso: 32, exposureTime: '1/250', lensMake: 'Apple', lensModel: 'iPhone XS back dual camera 6mm f/2.4',    flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'iphonex', name: 'iPhone X',
        make: 'Apple', model: 'iPhone X', software: '16.7.10',
        lenses: [
          { id: 'main',   name: '主摄 1x · 28mm',  focalLength: 4.0, focalLength35mm: 28, fNumber: 1.8, iso: 25, exposureTime: '1/500', lensMake: 'Apple', lensModel: 'iPhone X back dual camera 4mm f/1.8', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele2x', name: '长焦 2x · 57mm',  focalLength: 6.0, focalLength35mm: 57, fNumber: 2.4, iso: 32, exposureTime: '1/250', lensMake: 'Apple', lensModel: 'iPhone X back dual camera 6mm f/2.4',  flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'iphone8plus', name: 'iPhone 8 Plus',
        make: 'Apple', model: 'iPhone 8 Plus', software: '16.7.10',
        lenses: [
          { id: 'main',   name: '主摄 1x · 28mm',  focalLength: 3.99, focalLength35mm: 28, fNumber: 1.8, iso: 25, exposureTime: '1/500', lensMake: 'Apple', lensModel: 'iPhone 8 Plus back dual camera 3.99mm f/1.8', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele2x', name: '长焦 2x · 57mm',  focalLength: 6.6,  focalLength35mm: 57, fNumber: 2.8, iso: 32, exposureTime: '1/250', lensMake: 'Apple', lensModel: 'iPhone 8 Plus back dual camera 6.6mm f/2.8', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'iphone8', name: 'iPhone 8',
        make: 'Apple', model: 'iPhone 8', software: '16.7.10',
        lenses: [
          { id: 'main', name: '主摄 1x · 28mm', focalLength: 3.99, focalLength35mm: 28, fNumber: 1.8, iso: 25, exposureTime: '1/500', lensMake: 'Apple', lensModel: 'iPhone 8 back camera 3.99mm f/1.8', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'iphone7plus', name: 'iPhone 7 Plus',
        make: 'Apple', model: 'iPhone 7 Plus', software: '15.8.3',
        lenses: [
          { id: 'main',   name: '主摄 1x · 28mm',  focalLength: 3.99, focalLength35mm: 28, fNumber: 1.8, iso: 25, exposureTime: '1/500', lensMake: 'Apple', lensModel: 'iPhone 7 Plus back dual camera 3.99mm f/1.8', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele2x', name: '长焦 2x · 57mm',  focalLength: 6.6,  focalLength35mm: 57, fNumber: 2.8, iso: 32, exposureTime: '1/250', lensMake: 'Apple', lensModel: 'iPhone 7 Plus back dual camera 6.6mm f/2.8', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'iphone7', name: 'iPhone 7',
        make: 'Apple', model: 'iPhone 7', software: '15.8.3',
        lenses: [
          { id: 'main', name: '主摄 1x · 28mm', focalLength: 3.99, focalLength35mm: 28, fNumber: 1.8, iso: 25, exposureTime: '1/500', lensMake: 'Apple', lensModel: 'iPhone 7 back camera 3.99mm f/1.8', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'iphone6splus', name: 'iPhone 6s Plus',
        make: 'Apple', model: 'iPhone 6s Plus', software: '15.8.3',
        lenses: [
          { id: 'main', name: '主摄 1x · 29mm', focalLength: 4.15, focalLength35mm: 29, fNumber: 2.2, iso: 32, exposureTime: '1/500', lensMake: 'Apple', lensModel: 'iPhone 6s Plus back camera 4.15mm f/2.2', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'iphone6s', name: 'iPhone 6s',
        make: 'Apple', model: 'iPhone 6s', software: '15.8.3',
        lenses: [
          { id: 'main', name: '主摄 1x · 29mm', focalLength: 4.15, focalLength35mm: 29, fNumber: 2.2, iso: 32, exposureTime: '1/500', lensMake: 'Apple', lensModel: 'iPhone 6s back camera 4.15mm f/2.2', flash: 16, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      }
    ]
  },
  {
    id: 'samsung', brand: 'Samsung',
    models: [
      {
        id: 'galaxys25ultra', name: 'Galaxy S25 Ultra',
        make: 'samsung', model: 'SM-S938B', software: 'One UI 7.0',
        lenses: [
          { id: 'main',      name: '主摄 1x · 23mm',    focalLength: 6.3, focalLength35mm: 23,  fNumber: 1.7,  iso: 50,  exposureTime: '1/2000', lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 0.6x · 13mm', focalLength: 2.1, focalLength35mm: 13,  fNumber: 1.9,  iso: 80,  exposureTime: '1/1000', lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele3x',    name: '长焦 3x · 70mm',    focalLength: 4.3, focalLength35mm: 70,  fNumber: 2.4,  iso: 80,  exposureTime: '1/1000', lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele5x',    name: '长焦 5x · 115mm',   focalLength: 7.4, focalLength35mm: 115, fNumber: 3.7,  iso: 100, exposureTime: '1/500',  lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'galaxys24ultra', name: 'Galaxy S24 Ultra',
        make: 'samsung', model: 'SM-S928B', software: 'One UI 6.1.1',
        lenses: [
          { id: 'main',      name: '主摄 1x · 24mm',    focalLength: 6.4, focalLength35mm: 24,  fNumber: 1.7, iso: 50,  exposureTime: '1/2000', lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 0.6x · 13mm', focalLength: 1.7, focalLength35mm: 13,  fNumber: 1.9, iso: 80,  exposureTime: '1/1000', lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele3x',    name: '长焦 3x · 70mm',    focalLength: 4.3, focalLength35mm: 70,  fNumber: 2.4, iso: 80,  exposureTime: '1/1000', lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele5x',    name: '长焦 5x · 115mm',   focalLength: 7.4, focalLength35mm: 115, fNumber: 3.7, iso: 100, exposureTime: '1/500',  lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'galaxys23ultra', name: 'Galaxy S23 Ultra',
        make: 'samsung', model: 'SM-S918B', software: 'One UI 5.1',
        lenses: [
          { id: 'main',      name: '主摄 1x · 23mm',    focalLength: 6.4,  focalLength35mm: 23,  fNumber: 1.7, iso: 50,  exposureTime: '1/2000', lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 · 13mm',      focalLength: 1.7,  focalLength35mm: 13,  fNumber: 2.2, iso: 100, exposureTime: '1/500',  lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele3x',    name: '长焦 3x · 70mm',    focalLength: 4.3,  focalLength35mm: 70,  fNumber: 2.4, iso: 80,  exposureTime: '1/1000', lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele10x',   name: '长焦 10x · 230mm',  focalLength: 14.2, focalLength35mm: 230, fNumber: 4.9, iso: 200, exposureTime: '1/250',  lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'galaxys23', name: 'Galaxy S23',
        make: 'samsung', model: 'SM-S911B', software: 'One UI 5.1',
        lenses: [
          { id: 'main',      name: '主摄 1x · 24mm',    focalLength: 6.4, focalLength35mm: 24, fNumber: 1.8, iso: 50,  exposureTime: '1/2000', lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 · 13mm',      focalLength: 1.7, focalLength35mm: 13, fNumber: 2.2, iso: 100, exposureTime: '1/500',  lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele3x',    name: '长焦 3x · 66mm',    focalLength: 4.3, focalLength35mm: 66, fNumber: 2.4, iso: 80,  exposureTime: '1/1000', lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'galaxys22ultra', name: 'Galaxy S22 Ultra',
        make: 'samsung', model: 'SM-S908B', software: 'One UI 4.1',
        lenses: [
          { id: 'main',      name: '主摄 1x · 23mm',    focalLength: 6.4,  focalLength35mm: 23,  fNumber: 1.8, iso: 50,  exposureTime: '1/2000', lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 · 13mm',      focalLength: 1.7,  focalLength35mm: 13,  fNumber: 2.2, iso: 100, exposureTime: '1/500',  lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele3x',    name: '长焦 3x · 70mm',    focalLength: 4.3,  focalLength35mm: 70,  fNumber: 2.4, iso: 80,  exposureTime: '1/1000', lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele10x',   name: '长焦 10x · 230mm',  focalLength: 14.2, focalLength35mm: 230, fNumber: 4.9, iso: 200, exposureTime: '1/250',  lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'galaxys21ultra', name: 'Galaxy S21 Ultra',
        make: 'samsung', model: 'SM-G998B', software: 'One UI 3.1',
        lenses: [
          { id: 'main',      name: '主摄 1x · 24mm',    focalLength: 6.4,  focalLength35mm: 24,  fNumber: 1.8, iso: 50,  exposureTime: '1/2000', lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 · 13mm',      focalLength: 1.7,  focalLength35mm: 13,  fNumber: 2.2, iso: 100, exposureTime: '1/500',  lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele3x',    name: '长焦 3x · 72mm',    focalLength: 4.3,  focalLength35mm: 72,  fNumber: 2.4, iso: 80,  exposureTime: '1/1000', lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele10x',   name: '长焦 10x · 240mm',  focalLength: 14.2, focalLength35mm: 240, fNumber: 4.9, iso: 200, exposureTime: '1/250',  lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'galaxynote20ultra', name: 'Galaxy Note20 Ultra',
        make: 'samsung', model: 'SM-N986B', software: 'One UI 2.5',
        lenses: [
          { id: 'main',      name: '主摄 1x · 26mm',    focalLength: 5.4,  focalLength35mm: 26,  fNumber: 1.8, iso: 50,  exposureTime: '1/2000', lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 · 13mm',      focalLength: 1.7,  focalLength35mm: 13,  fNumber: 2.2, iso: 100, exposureTime: '1/500',  lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele5x',    name: '潜望长焦 5x · 120mm', focalLength: 7.8, focalLength35mm: 120, fNumber: 3.0, iso: 100, exposureTime: '1/500',  lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      }
    ]
  },
  {
    id: 'google', brand: 'Google',
    models: [
      {
        id: 'pixel9pro', name: 'Pixel 9 Pro',
        make: 'Google', model: 'Pixel 9 Pro', software: 'Android 15',
        lenses: [
          { id: 'main',      name: '主摄 1x · 25mm',   focalLength: 7.0,  focalLength35mm: 25,  fNumber: 1.68, iso: 50, exposureTime: '1/2000', lensModel: 'rear main camera',      flash: 0, exposureProgram: 2, meteringMode: 3, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 · 12mm',     focalLength: 2.2,  focalLength35mm: 12,  fNumber: 1.7,  iso: 64, exposureTime: '1/1000', lensModel: 'rear ultrawide camera', flash: 0, exposureProgram: 2, meteringMode: 3, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele5x',    name: '长焦 5x · 122mm',  focalLength: 8.8,  focalLength35mm: 122, fNumber: 2.8,  iso: 80, exposureTime: '1/1000', lensModel: 'rear telephoto camera', flash: 0, exposureProgram: 2, meteringMode: 3, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'pixel8pro', name: 'Pixel 8 Pro',
        make: 'Google', model: 'Pixel 8 Pro', software: 'Android 14',
        lenses: [
          { id: 'main',      name: '主摄 1x · 24mm',   focalLength: 6.8,  focalLength35mm: 24,  fNumber: 1.68, iso: 50, exposureTime: '1/2000', lensModel: 'rear main camera',      flash: 0, exposureProgram: 2, meteringMode: 3, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 · 12mm',     focalLength: 1.76, focalLength35mm: 12,  fNumber: 1.95, iso: 80, exposureTime: '1/1000', lensModel: 'rear ultrawide camera', flash: 0, exposureProgram: 2, meteringMode: 3, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele5x',    name: '长焦 5x · 120mm',  focalLength: 8.0,  focalLength35mm: 120, fNumber: 2.8,  iso: 80, exposureTime: '1/1000', lensModel: 'rear telephoto camera', flash: 0, exposureProgram: 2, meteringMode: 3, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      }
    ]
  },
  {
    id: 'xiaomi', brand: 'Xiaomi',
    models: [
      {
        id: 'xiaomi15ultra', name: 'Xiaomi 15 Ultra',
        make: 'Xiaomi', model: 'Xiaomi 15 Ultra', software: 'HyperOS 2.0',
        lenses: [
          { id: 'main',      name: '主摄 Summilux · 23mm', focalLength: 6.3, focalLength35mm: 23,  fNumber: 1.63, iso: 50,  exposureTime: '1/2000', lensMake: 'LEICA', lensModel: 'LEICA SUMMILUX-M 1:1.63/23 ASPH.',    flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 · 12mm',         focalLength: 1.9, focalLength35mm: 12,  fNumber: 1.8,  iso: 80,  exposureTime: '1/1000', lensModel: '',                                                      flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele3x',    name: '长焦 3.2x · 73mm',     focalLength: 4.6, focalLength35mm: 73,  fNumber: 1.8,  iso: 64,  exposureTime: '1/1000', lensModel: '',                                                      flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele5x',    name: '长焦 5x · 120mm',      focalLength: 7.7, focalLength35mm: 120, fNumber: 2.5,  iso: 100, exposureTime: '1/500',  lensModel: '',                                                      flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'xiaomi14ultra', name: 'Xiaomi 14 Ultra',
        make: 'Xiaomi', model: 'Xiaomi 14 Ultra', software: 'HyperOS 1.0',
        lenses: [
          { id: 'main',      name: '主摄 Summilux · 23mm', focalLength: 6.3, focalLength35mm: 23,  fNumber: 1.63, iso: 50,  exposureTime: '1/2000', lensMake: 'LEICA', lensModel: 'LEICA SUMMILUX-M 1:1.63/23 ASPH.',    flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 · 12mm',         focalLength: 1.9, focalLength35mm: 12,  fNumber: 1.8,  iso: 80,  exposureTime: '1/1000', lensModel: '',                                                      flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele3x',    name: '长焦 3.2x · 75mm',     focalLength: 4.7, focalLength35mm: 75,  fNumber: 1.8,  iso: 64,  exposureTime: '1/1000', lensModel: '',                                                      flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele5x',    name: '长焦 5x · 120mm',      focalLength: 7.8, focalLength35mm: 120, fNumber: 2.5,  iso: 100, exposureTime: '1/500',  lensModel: '',                                                      flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      }
    ]
  },
  {
    id: 'huawei', brand: 'Huawei',
    models: [
      {
        id: 'pura70ultra', name: 'Pura 70 Ultra',
        make: 'HUAWEI', model: 'BVL-AN00', software: 'HarmonyOS 4.2',
        lenses: [
          { id: 'main',      name: '主摄 Summilux · 23mm', focalLength: 5.9,  focalLength35mm: 23,  fNumber: 1.67, iso: 50,  exposureTime: '1/2000', lensMake: 'LEICA', lensModel: 'LEICA SUMMILUX-M 1:1.67/23 ASPH.', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 · 13mm',         focalLength: 1.7,  focalLength35mm: 13,  fNumber: 2.2,  iso: 100, exposureTime: '1/500',  lensModel: '',                                                 flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele3x',    name: '长焦 3.5x · 80mm',     focalLength: 4.7,  focalLength35mm: 80,  fNumber: 2.1,  iso: 80,  exposureTime: '1/1000', lensModel: '',                                                 flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'periscope', name: '潜望长焦 10x · 230mm',  focalLength: 14.3, focalLength35mm: 230, fNumber: 3.5,  iso: 200, exposureTime: '1/250',  lensModel: '',                                                 flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'mate60pro', name: 'Mate 60 Pro',
        make: 'HUAWEI', model: 'BRA-AL00', software: 'HarmonyOS 4.0',
        lenses: [
          { id: 'main',      name: '主摄 · 23mm',          focalLength: 5.4,  focalLength35mm: 23,  fNumber: 1.7, iso: 50,  exposureTime: '1/2000', lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 · 13mm',         focalLength: 1.7,  focalLength35mm: 13,  fNumber: 2.2, iso: 100, exposureTime: '1/500',  lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'periscope', name: '潜望长焦 10x · 230mm',  focalLength: 14.3, focalLength35mm: 230, fNumber: 3.5, iso: 200, exposureTime: '1/250',  lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      }
    ]
  },
  {
    id: 'oneplus', brand: 'OnePlus',
    models: [
      {
        id: 'oneplus13', name: 'OnePlus 13',
        make: 'OnePlus', model: 'CPH2655', software: 'OxygenOS 15.0',
        lenses: [
          { id: 'main',      name: '主摄 Hasselblad · 23mm', focalLength: 6.0, focalLength35mm: 23, fNumber: 1.6, iso: 64,  exposureTime: '1/2000', lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 · 14mm',           focalLength: 2.4, focalLength35mm: 14, fNumber: 2.0, iso: 100, exposureTime: '1/500',  lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele3x',    name: '长焦 3x · 70mm',         focalLength: 4.5, focalLength35mm: 70, fNumber: 2.6, iso: 100, exposureTime: '1/500',  lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      }
    ]
  },
  {
    id: 'vivo', brand: 'vivo',
    models: [
      {
        id: 'vivox200ultra', name: 'X200 Ultra',
        make: 'vivo', model: 'V2401A', software: 'OriginOS 5.0',
        lenses: [
          { id: 'main',      name: '主摄 Zeiss · 23mm',    focalLength: 5.9,  focalLength35mm: 23,  fNumber: 1.57, iso: 50,  exposureTime: '1/2000', lensMake: 'ZEISS', lensModel: 'ZEISS Vario-Tessar T* 1:1.57/23', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 · 14mm',         focalLength: 2.2,  focalLength35mm: 14,  fNumber: 2.0,  iso: 100, exposureTime: '1/500',  lensModel: '',                                               flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele200',   name: '潜望长焦 · 200mm',      focalLength: 13.0, focalLength35mm: 200, fNumber: 2.67, iso: 100, exposureTime: '1/500',  lensModel: '',                                               flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'vivox90proplusx', name: 'X90 Pro+',
        make: 'vivo', model: 'V2227A', software: 'OriginOS 4.0',
        lenses: [
          { id: 'main',      name: '主摄 Zeiss 1" · 23mm',  focalLength: 7.27, focalLength35mm: 23,  fNumber: 1.75, iso: 50,  exposureTime: '1/2000', lensMake: 'ZEISS', lensModel: 'ZEISS Vario-Tessar T* 1:1.75/23', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 · 14mm',          focalLength: 2.2,  focalLength35mm: 14,  fNumber: 2.2,  iso: 80,  exposureTime: '1/1000', lensModel: '',                                               flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele50mm',  name: '人像 2.2x · 50mm',      focalLength: 3.4,  focalLength35mm: 50,  fNumber: 1.75, iso: 50,  exposureTime: '1/1000', lensMake: 'ZEISS', lensModel: 'ZEISS Sonnar T* 1:1.75/50',      flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele90mm',  name: '潜望长焦 5x · 90mm',    focalLength: 5.8,  focalLength35mm: 90,  fNumber: 2.8,  iso: 80,  exposureTime: '1/500',  lensModel: '',                                               flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'vivox80pro', name: 'X80 Pro',
        make: 'vivo', model: 'V2186A', software: 'OriginOS 3.0',
        lenses: [
          { id: 'main',      name: '主摄 Zeiss · 23mm',     focalLength: 4.1,  focalLength35mm: 23,  fNumber: 1.57, iso: 50,  exposureTime: '1/2000', lensMake: 'ZEISS', lensModel: 'ZEISS Vario-Tessar T* 1:1.57/23', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 · 14mm',          focalLength: 2.2,  focalLength35mm: 14,  fNumber: 2.2,  iso: 80,  exposureTime: '1/1000', lensModel: '',                                               flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele50mm',  name: '人像 2x · 50mm',        focalLength: 3.4,  focalLength35mm: 50,  fNumber: 1.85, iso: 64,  exposureTime: '1/1000', lensMake: 'ZEISS', lensModel: 'ZEISS Sonnar T* 1:1.85/50',      flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele125mm', name: '潜望长焦 5x · 125mm',   focalLength: 8.3,  focalLength35mm: 125, fNumber: 3.4,  iso: 100, exposureTime: '1/500',  lensModel: '',                                               flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'vivox70proplusx', name: 'X70 Pro+',
        make: 'vivo', model: 'V2145A', software: 'OriginOS 2.0',
        lenses: [
          { id: 'main',      name: '主摄 Zeiss · 23mm',     focalLength: 4.1,  focalLength35mm: 23,  fNumber: 1.57, iso: 64,  exposureTime: '1/2000', lensMake: 'ZEISS', lensModel: 'ZEISS Vario-Tessar T* 1:1.57/23', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 · 14mm',          focalLength: 2.2,  focalLength35mm: 14,  fNumber: 2.2,  iso: 80,  exposureTime: '1/1000', lensModel: '',                                               flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele50mm',  name: '人像 2x · 50mm',        focalLength: 3.4,  focalLength35mm: 50,  fNumber: 1.85, iso: 64,  exposureTime: '1/1000', lensMake: 'ZEISS', lensModel: 'ZEISS Sonnar T* 1:1.85/50',      flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele125mm', name: '潜望长焦 5x · 125mm',   focalLength: 8.3,  focalLength35mm: 125, fNumber: 3.4,  iso: 100, exposureTime: '1/500',  lensModel: '',                                               flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      }
    ]
  },
  {
    id: 'oppo', brand: 'OPPO',
    models: [
      {
        id: 'findx8pro', name: 'Find X8 Pro',
        make: 'OPPO', model: 'PFFM10', software: 'ColorOS 15',
        lenses: [
          { id: 'main',      name: '主摄 · 23mm',     focalLength: 6.0, focalLength35mm: 23,  fNumber: 1.6, iso: 64,  exposureTime: '1/2000', lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 · 15mm',   focalLength: 2.0, focalLength35mm: 15,  fNumber: 2.2, iso: 100, exposureTime: '1/500',  lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele3x',    name: '长焦 3x · 73mm',  focalLength: 4.6, focalLength35mm: 73,  fNumber: 2.6, iso: 100, exposureTime: '1/500',  lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele6x',    name: '长焦 6x · 135mm', focalLength: 8.5, focalLength35mm: 135, fNumber: 3.0, iso: 200, exposureTime: '1/250',  lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'findx7ultra', name: 'Find X7 Ultra',
        make: 'OPPO', model: 'PHZ110', software: 'ColorOS 14.0',
        lenses: [
          { id: 'main',      name: '主摄 1" · 23mm',   focalLength: 5.9, focalLength35mm: 23,  fNumber: 1.67, iso: 50,  exposureTime: '1/2000', lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 · 14mm',    focalLength: 2.0, focalLength35mm: 14,  fNumber: 2.0,  iso: 80,  exposureTime: '1/1000', lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele3x',    name: '潜望长焦 3x · 73mm', focalLength: 4.6, focalLength35mm: 73, fNumber: 2.6, iso: 80,  exposureTime: '1/1000', lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele6x',    name: '长焦 6x · 135mm',  focalLength: 8.5, focalLength35mm: 135, fNumber: 2.6,  iso: 200, exposureTime: '1/250',  lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'findx6pro', name: 'Find X6 Pro',
        make: 'OPPO', model: 'PGEM10', software: 'ColorOS 13.0',
        lenses: [
          { id: 'main',      name: '主摄 1" · 23mm',      focalLength: 5.9, focalLength35mm: 23, fNumber: 1.7,  iso: 50,  exposureTime: '1/2000', lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 · 13mm',        focalLength: 1.7, focalLength35mm: 13, fNumber: 2.2,  iso: 100, exposureTime: '1/500',  lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele3x',    name: '潜望长焦 3x · 72mm',   focalLength: 4.4, focalLength35mm: 72, fNumber: 2.35, iso: 80,  exposureTime: '1/1000', lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      },
      {
        id: 'findx5pro', name: 'Find X5 Pro',
        make: 'OPPO', model: 'PGBM10', software: 'ColorOS 12.1',
        lenses: [
          { id: 'main',      name: '主摄 · 23mm',    focalLength: 4.2, focalLength35mm: 23, fNumber: 1.7,  iso: 64,  exposureTime: '1/500', lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'ultrawide', name: '超广角 · 14mm',  focalLength: 2.0, focalLength35mm: 14, fNumber: 2.2,  iso: 100, exposureTime: '1/500', lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 },
          { id: 'tele2dot3x', name: '长焦 2.3x · 52mm', focalLength: 3.2, focalLength35mm: 52, fNumber: 2.4, iso: 64, exposureTime: '1/500',  lensModel: '', flash: 0, exposureProgram: 2, meteringMode: 5, whiteBalance: 0, exposureMode: 0, sceneCaptureType: 0, digitalZoomRatio: 1.0 }
        ]
      }
    ]
  }
];

// ============================================================
// 全局状态
let currentImageData = null;
let originalExifData = null;
let gpsMap = null;
let gpsMarker = null;
let currentPresetMetadata = null; // 设备预设的隐藏元数据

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
        const maxSize = 50 * 1024 * 1024; // 50MB

        if (!allowedTypes.includes(file.type)) {
            showMessage('error', '不支持的文件格式。请上传 JPEG、PNG 或 TIFF 图片。');
            return false;
        }

        if (file.size > maxSize) {
            showMessage('error', '文件太大。最大支持 50MB。');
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
    const qualitySlider    = document.getElementById('quality');
    const qualityValue     = document.getElementById('qualityValue');
    const qualityRow       = document.getElementById('qualityRow');
    const losslessRow      = document.getElementById('losslessRow');
    const formatSelect     = document.getElementById('outputFormat');

    if (!losslessCheckbox || !qualitySlider || !qualityValue || !qualityRow) return;

    qualitySlider.addEventListener('input', () => {
        qualityValue.textContent = qualitySlider.value;
    });

    function applyLosslessState() {
        if (losslessCheckbox.checked) {
            qualityRow.style.opacity = '0.5';
            qualityRow.style.pointerEvents = 'none';
        } else {
            qualityRow.style.opacity = '1';
            qualityRow.style.pointerEvents = 'auto';
        }
    }

    losslessCheckbox.addEventListener('change', applyLosslessState);

    if (formatSelect) {
        formatSelect.addEventListener('change', () => {
            const fmt = formatSelect.value;
            if (fmt === 'png') {
                // PNG 天然无损，隐藏两个选项
                losslessRow.style.display = 'none';
                qualityRow.style.display  = 'none';
            } else if (fmt === 'jpeg') {
                losslessRow.style.display = '';
                qualityRow.style.display  = '';
                applyLosslessState();
            } else {
                // webp / heic：只有质量滑块
                losslessRow.style.display  = 'none';
                qualityRow.style.display   = '';
                qualityRow.style.opacity   = '1';
                qualityRow.style.pointerEvents = 'auto';
            }
        });
    }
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

// ============================================================
// 设备预设 UI 逻辑
// ============================================================

function initPresetSelector() {
    const brandSelect = document.getElementById('presetBrand');
    const modelSelect = document.getElementById('presetModel');
    const lensSelect = document.getElementById('presetLens');
    const applyBtn = document.getElementById('applyPresetBtn');
    if (!brandSelect) return;

    // 填充品牌列表
    DEVICE_PRESETS.forEach(b => {
        const opt = document.createElement('option');
        opt.value = b.id;
        opt.textContent = b.brand;
        brandSelect.appendChild(opt);
    });

    brandSelect.addEventListener('change', () => {
        const brandId = brandSelect.value;
        // 重置下级
        modelSelect.innerHTML = '<option value="">选择型号...</option>';
        lensSelect.innerHTML = '<option value="">选择镜头...</option>';
        modelSelect.disabled = true;
        lensSelect.disabled = true;
        applyBtn.disabled = true;

        if (!brandId) return;
        const brand = DEVICE_PRESETS.find(b => b.id === brandId);
        if (!brand) return;

        brand.models.forEach(m => {
            const opt = document.createElement('option');
            opt.value = m.id;
            opt.textContent = m.name;
            modelSelect.appendChild(opt);
        });
        modelSelect.disabled = false;
    });

    modelSelect.addEventListener('change', () => {
        const brandId = brandSelect.value;
        const modelId = modelSelect.value;
        lensSelect.innerHTML = '<option value="">选择镜头...</option>';
        lensSelect.disabled = true;
        applyBtn.disabled = true;

        if (!modelId) return;
        const brand = DEVICE_PRESETS.find(b => b.id === brandId);
        if (!brand) return;
        const model = brand.models.find(m => m.id === modelId);
        if (!model) return;

        model.lenses.forEach(l => {
            const opt = document.createElement('option');
            opt.value = l.id;
            opt.textContent = l.name;
            lensSelect.appendChild(opt);
        });
        lensSelect.disabled = false;
    });

    lensSelect.addEventListener('change', () => {
        applyBtn.disabled = !lensSelect.value;
    });

    applyBtn.addEventListener('click', () => {
        applyDevicePreset(brandSelect.value, modelSelect.value, lensSelect.value);
    });
}

function applyDevicePreset(brandId, modelId, lensId) {
    const brand = DEVICE_PRESETS.find(b => b.id === brandId);
    if (!brand) return;
    const model = brand.models.find(m => m.id === modelId);
    if (!model) return;
    const lens = model.lenses.find(l => l.id === lensId);
    if (!lens) return;

    // 填充可见表单字段
    document.getElementById('make').value = model.make;
    document.getElementById('model').value = model.model;
    document.getElementById('software').value = model.software;
    document.getElementById('focalLength').value = lens.focalLength;
    document.getElementById('focalLength35mm').value = lens.focalLength35mm;
    document.getElementById('fNumber').value = lens.fNumber;
    document.getElementById('lensModel').value = lens.lensModel || '';
    if (lens.iso !== undefined) document.getElementById('iso').value = lens.iso;
    if (lens.exposureTime !== undefined) document.getElementById('exposureTime').value = lens.exposureTime;

    // 如果表单有 flash 字段，也填充
    const flashEl = document.getElementById('flash');
    if (flashEl) flashEl.value = lens.flash !== undefined ? lens.flash : 0;

    // 存储隐藏元数据（提交时一并发送）
    currentPresetMetadata = {
        lensMake: lens.lensMake || undefined,
        flash: lens.flash !== undefined ? lens.flash : 0,
        exposureProgram: lens.exposureProgram,
        meteringMode: lens.meteringMode,
        whiteBalance: lens.whiteBalance,
        exposureMode: lens.exposureMode,
        sceneCaptureType: lens.sceneCaptureType,
        digitalZoomRatio: lens.digitalZoomRatio !== undefined ? lens.digitalZoomRatio : 1.0,
        exposureBias: 0
    };

    // 删除空字符串值
    Object.keys(currentPresetMetadata).forEach(k => {
        if (currentPresetMetadata[k] === '' || currentPresetMetadata[k] === undefined) {
            delete currentPresetMetadata[k];
        }
    });

    showMessage('success', `已应用预设：${model.name} · ${lens.name}`);
}

// ============================================================
// GPS 地点搜索
// ============================================================

function initGPSSearch() {
    const searchInput  = document.getElementById('gpsSearch');
    const searchBtn    = document.getElementById('gpsSearchBtn');
    const resultsList  = document.getElementById('gpsSearchResults');
    if (!searchInput) return;

    let searchTimer = null;

    function hideResults() {
        resultsList.innerHTML = '';
        resultsList.style.display = 'none';
    }

    function showResults(results) {
        resultsList.innerHTML = '';
        if (!results || results.length === 0) {
            const li = document.createElement('li');
            li.className = 'gps-result-none';
            li.textContent = '未找到相关地点';
            resultsList.appendChild(li);
            resultsList.style.display = 'block';
            return;
        }
        results.forEach(r => {
            const li = document.createElement('li');
            li.className = 'gps-result-item';
            // 显示前两段地名，截断超长内容
            const parts = r.display_name.split(', ');
            const shortName = parts.slice(0, 3).join(', ');
            const fullName  = r.display_name;
            li.textContent = shortName;
            li.title = fullName;
            li.addEventListener('click', () => {
                const lat = parseFloat(r.lat);
                const lng = parseFloat(r.lon);
                document.getElementById('gpsLatitude').value  = lat.toFixed(6);
                document.getElementById('gpsLongitude').value = lng.toFixed(6);
                if (window.gpsMapComponent) {
                    window.gpsMapComponent.setLocation(lat, lng);
                }
                searchInput.value = parts.slice(0, 2).join(', ');
                hideResults();
                showMessage('success', `已定位：${shortName}`);
            });
            resultsList.appendChild(li);
        });
        resultsList.style.display = 'block';
    }

    async function doSearch() {
        const query = searchInput.value.trim();
        if (!query) { hideResults(); return; }

        // 直接输入坐标（支持中英文逗号）
        const coordMatch = query.match(/^(-?\d+\.?\d*)\s*[,，]\s*(-?\d+\.?\d*)$/);
        if (coordMatch) {
            const lat = parseFloat(coordMatch[1]);
            const lng = parseFloat(coordMatch[2]);
            if (lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180) {
                document.getElementById('gpsLatitude').value  = lat.toFixed(6);
                document.getElementById('gpsLongitude').value = lng.toFixed(6);
                if (window.gpsMapComponent) {
                    window.gpsMapComponent.setLocation(lat, lng);
                }
                hideResults();
                showMessage('success', `已设置坐标：${lat.toFixed(6)}, ${lng.toFixed(6)}`);
                return;
            }
        }

        const origText = searchBtn.textContent;
        searchBtn.textContent = '...';
        searchBtn.disabled = true;
        try {
            const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=6&accept-language=zh-CN,zh,en`;
            const res = await fetch(url);
            if (!res.ok) throw new Error('network');
            const data = await res.json();
            showResults(data);
        } catch {
            showResults([]);
        } finally {
            searchBtn.textContent = origText;
            searchBtn.disabled = false;
        }
    }

    // 输入 600ms 后自动触发搜索
    searchInput.addEventListener('input', () => {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(doSearch, 600);
    });

    searchInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') { e.preventDefault(); clearTimeout(searchTimer); doSearch(); }
        if (e.key === 'Escape') hideResults();
    });

    searchBtn.addEventListener('click', () => {
        clearTimeout(searchTimer);
        doSearch();
    });

    // 点击搜索框外部关闭下拉列表
    document.addEventListener('click', e => {
        if (!e.target.closest('.gps-search-row')) hideResults();
    });
}

function clearPresetSelectors() {
    const brandSelect = document.getElementById('presetBrand');
    const modelSelect = document.getElementById('presetModel');
    const lensSelect = document.getElementById('presetLens');
    const applyBtn = document.getElementById('applyPresetBtn');
    if (!brandSelect) return;
    brandSelect.value = '';
    modelSelect.innerHTML = '<option value="">选择型号...</option>';
    modelSelect.disabled = true;
    lensSelect.innerHTML = '<option value="">选择镜头...</option>';
    lensSelect.disabled = true;
    if (applyBtn) applyBtn.disabled = true;
    currentPresetMetadata = null;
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

    // 初始化设备预设选择器
    initPresetSelector();

    // 初始化 GPS 地点搜索
    initGPSSearch();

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
        'iso', 'fNumber', 'focalLength', 'focalLength35mm', 'exposureTime', 'flash',
        'lensModel',
        'artist', 'copyright',
        'imageDescription', 'userComment'
    ];
    
    // GPS 字段
    const gpsFields = ['gpsLatitude', 'gpsLongitude', 'gpsAltitude'];
    
    fields.forEach(field => {
        const element = document.getElementById(field);
        if (element && element.value.trim() !== '') {
            let value = element.value.trim();
            
            // 将 datetime-local 转换为 EXIF 格式（只处理日期字段，不处理 exposureTime）
            if (field === 'dateTime' || field === 'dateTimeOriginal' || field === 'dateTimeDigitized') {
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

    // 合并设备预设的隐藏元数据
    if (currentPresetMetadata) {
        Object.assign(formData, currentPresetMetadata);
    }

    return formData;
}

function getOutputOptions() {
    const losslessCheckbox = document.getElementById('lossless');
    const qualitySlider    = document.getElementById('quality');
    const formatSelect     = document.getElementById('outputFormat');

    return {
        lossless: losslessCheckbox ? losslessCheckbox.checked : false,
        quality:  qualitySlider ? parseInt(qualitySlider.value) : 95,
        format:   formatSelect  ? formatSelect.value : 'jpeg'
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
    // 清空预设选择和搜索框
    clearPresetSelectors();
    const gpsSearchEl = document.getElementById('gpsSearch');
    if (gpsSearchEl) gpsSearchEl.value = '';
    const gpsResultsEl = document.getElementById('gpsSearchResults');
    if (gpsResultsEl) { gpsResultsEl.innerHTML = ''; gpsResultsEl.style.display = 'none'; }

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
