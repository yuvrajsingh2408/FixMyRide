const fs = require('fs');
const path = require('path');
const cloudinary = require('cloudinary').v2;

// Check AWS S3 configurations
const s3BucketName = process.env.AWS_S3_BUCKET;
const s3AccessKeyId = process.env.AWS_ACCESS_KEY_ID;
const s3SecretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;
const s3Region = process.env.AWS_REGION || 'us-east-1';

let s3ClientActive = false;
let s3Instance = null;

if (s3BucketName && s3AccessKeyId && s3SecretAccessKey) {
  try {
    const { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } = require('@aws-sdk/client-s3');
    const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');
    
    s3Instance = new S3Client({
      credentials: {
        accessKeyId: s3AccessKeyId,
        secretAccessKey: s3SecretAccessKey
      },
      region: s3Region
    });
    s3ClientActive = true;
    console.log('AWS S3 storage service initialized successfully.');
  } catch (err) {
    console.warn('AWS S3 SDK client initialization failed. Defaulting to Cloudinary/Local storage.');
  }
}

/**
 * Enterprise storage manager supporting S3, Cloudinary, and Local disk upload pipelines
 */
class StorageService {
  /**
   * Upload file to active enterprise storage
   */
  static async uploadFile(localPath, originalName) {
    if (!fs.existsSync(localPath)) {
      throw new Error(`File not found at path: ${localPath}`);
    }

    const fileExt = path.extname(originalName || localPath);
    const fileKey = `uploads/fmr_${Date.now()}_${Math.random().toString(36).substr(2, 5)}${fileExt}`;

    // 1. Try S3 upload if active
    if (s3ClientActive && s3Instance) {
      try {
        const { PutObjectCommand } = require('@aws-sdk/client-s3');
        const fileContent = fs.readFileSync(localPath);
        
        await s3Instance.send(new PutObjectCommand({
          Bucket: s3BucketName,
          Key: fileKey,
          Body: fileContent,
          ContentType: this.getContentType(fileExt)
        }));

        // Delete temporary file
        fs.unlinkSync(localPath);

        return {
          storageType: 'S3',
          fileKey: fileKey,
          url: `https://${s3BucketName}.s3.${s3Region}.amazonaws.com/${fileKey}`,
          optimizedUrl: `https://${s3BucketName}.s3.${s3Region}.amazonaws.com/${fileKey}` // S3 optimization can be handled via CloudFront CDN
        };
      } catch (error) {
        console.error('AWS S3 upload error. Falling back to Cloudinary/Local.', error);
      }
    }

    // 2. Try Cloudinary upload
    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    if (cloudName && cloudName !== 'cloud_placeholder') {
      try {
        const result = await cloudinary.uploader.upload(localPath, {
          folder: 'fixmyride',
          transformation: [{ width: 800, height: 800, crop: 'limit' }, { quality: 'auto' }]
        });
        
        fs.unlinkSync(localPath);

        return {
          storageType: 'Cloudinary',
          fileKey: result.public_id,
          url: result.secure_url,
          optimizedUrl: result.secure_url,
          thumbnailUrl: result.secure_url.replace('/upload/', '/upload/w_200,h_200,c_thumb/')
        };
      } catch (error) {
        console.error('Cloudinary upload error. Falling back to local disk.', error);
      }
    }

    // 3. Fallback to Local disk storage (moved from temp)
    const publicUploadDir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(publicUploadDir)) {
      fs.mkdirSync(publicUploadDir, { recursive: true });
    }

    const localFilename = path.basename(fileKey);
    const destPath = path.join(publicUploadDir, localFilename);
    fs.renameSync(localPath, destPath);

    return {
      storageType: 'Local',
      fileKey: localFilename,
      url: `/uploads/${localFilename}`,
      optimizedUrl: `/uploads/${localFilename}`
    };
  }

  /**
   * Generate secure pre-signed download URLs for S3 assets
   */
  static async getSignedUrl(fileKey, expirySeconds = 3600) {
    if (s3ClientActive && s3Instance && fileKey.startsWith('uploads/')) {
      try {
        const { GetObjectCommand } = require('@aws-sdk/client-s3');
        const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');
        
        const command = new GetObjectCommand({
          Bucket: s3BucketName,
          Key: fileKey
        });

        return await getSignedUrl(s3Instance, command, { expiresIn: expirySeconds });
      } catch (error) {
        console.error('S3 pre-signed URL generation failed:', error);
      }
    }

    // Default return public relative path
    if (fileKey.startsWith('uploads/')) {
      return `/uploads/${path.basename(fileKey)}`;
    }
    return fileKey.startsWith('/') ? fileKey : `/uploads/${fileKey}`;
  }

  /**
   * Delete asset files from S3/Cloudinary
   */
  static async deleteFile(fileKey) {
    if (s3ClientActive && s3Instance && fileKey.startsWith('uploads/')) {
      try {
        const { DeleteObjectCommand } = require('@aws-sdk/client-s3');
        await s3Instance.send(new DeleteObjectCommand({
          Bucket: s3BucketName,
          Key: fileKey
        }));
        return true;
      } catch (error) {
        console.error('S3 asset delete failed:', error);
      }
    } else if (fileKey.startsWith('fixmyride/')) {
      // Cloudinary deletion
      try {
        await cloudinary.uploader.destroy(fileKey);
        return true;
      } catch (error) {
        console.error('Cloudinary asset delete failed:', error);
      }
    } else {
      // Local deletion
      try {
        const localPath = path.join(__dirname, '../uploads', fileKey);
        if (fs.existsSync(localPath)) {
          fs.unlinkSync(localPath);
        }
        return true;
      } catch (error) {
        console.error('Local asset delete failed:', error);
      }
    }
    return false;
  }

  static getContentType(ext) {
    const types = {
      '.png': 'image/png',
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.gif': 'image/gif',
      '.pdf': 'application/pdf',
      '.csv': 'text/csv'
    };
    return types[ext.toLowerCase()] || 'application/octet-stream';
  }
}

module.exports = StorageService;
