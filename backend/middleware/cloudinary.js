const cloudinary = require('cloudinary').v2;
const multer = require('multer');
const fs = require('fs');
const path = require('path');

const cloudName = process.env.CLOUDINARY_CLOUD_NAME || 'cloud_placeholder';
const apiKey = process.env.CLOUDINARY_API_KEY || 'key_placeholder';
const apiSecret = process.env.CLOUDINARY_API_SECRET || 'secret_placeholder';

let cloudinaryActive = false;

if (cloudName !== 'cloud_placeholder' && apiKey !== 'key_placeholder') {
  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret
  });
  cloudinaryActive = true;
}

// Config temporary multer storage directories
const diskStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`);
  }
});

const upload = multer({
  storage: diskStorage,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

/**
 * Cloudinary middleware wrapper
 */
const uploadCloud = async (req, res, next) => {
  if (!req.file && (!req.files || req.files.length === 0)) {
    return next();
  }

  try {
    if (!cloudinaryActive) {
      if (req.file) {
        req.file.cloudinaryUrl = `/uploads/${req.file.filename}`;
      }
      if (req.files) {
        req.files.forEach(f => {
          f.cloudinaryUrl = `/uploads/${f.filename}`;
        });
      }
      return next();
    }

    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: 'fixmyride',
        transformation: [{ width: 800, height: 800, crop: 'limit' }, { quality: 'auto' }]
      });
      if (fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
      req.file.cloudinaryUrl = result.secure_url;
      req.file.thumbnailUrl = result.secure_url.replace('/upload/', '/upload/w_200,h_200,c_thumb/');
    }

    if (req.files) {
      for (const file of req.files) {
        const result = await cloudinary.uploader.upload(file.path, {
          folder: 'fixmyride',
          transformation: [{ width: 800, height: 800, crop: 'limit' }, { quality: 'auto' }]
        });
        if (fs.existsSync(file.path)) {
          fs.unlinkSync(file.path);
        }
        file.cloudinaryUrl = result.secure_url;
        file.thumbnailUrl = result.secure_url.replace('/upload/', '/upload/w_200,h_200,c_thumb/');
      }
    }

    next();
  } catch (error) {
    console.error('Cloudinary media upload middleware error:', error);
    next(error);
  }
};

module.exports = {
  upload,
  uploadCloud
};
