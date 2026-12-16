const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { cloudinary, configureCloudinary, isCloudinaryConfigured } = require('../config/cloudinary');
const AppError = require('../utils/AppError');

const MIME_TO_EXT = {
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

const ALLOWED_SUBFOLDERS = new Set(['categories', 'products', 'banners', 'general']);

function sanitizeSubfolder(folder) {
  const clean = String(folder || 'general')
    .toLowerCase()
    .trim();
  return ALLOWED_SUBFOLDERS.has(clean) ? clean : 'general';
}

async function uploadImageBuffer(buffer, mimeType, folder = 'general') {
  const safeSubfolder = sanitizeSubfolder(folder);
  const ext = MIME_TO_EXT[mimeType];
  if (!ext) {
    throw new AppError('Unsupported image format. Only JPG, PNG and WEBP are allowed.', 400);
  }

  if (isCloudinaryConfigured()) {
    configureCloudinary();
    const baseFolder = process.env.CLOUDINARY_FOLDER || 'mk-textiles';

    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: `${baseFolder}/${safeSubfolder}`,
          resource_type: 'image',
          allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
        },
        (error, result) => {
          if (error || !result) {
            return reject(
              new AppError('Failed to upload image to cloud storage. Please try again.', 502)
            );
          }
          return resolve({
            url: result.secure_url,
            publicId: result.public_id,
          });
        }
      );
      uploadStream.end(buffer);
    });
  }

  if (process.env.NODE_ENV === 'production') {
    throw new AppError(
      'Cloudinary image storage credentials are not configured on the server.',
      500
    );
  }

  // Safe local disk fallback ONLY in development/test when Cloudinary env keys are placeholders
  const uploadsRoot = path.join(__dirname, '..', 'uploads', safeSubfolder);
  fs.mkdirSync(uploadsRoot, { recursive: true });
  const fileName = `${Date.now()}-${crypto.randomUUID()}.${ext}`;
  const filePath = path.join(uploadsRoot, fileName);
  await fs.promises.writeFile(filePath, buffer);

  return {
    url: `/uploads/${safeSubfolder}/${fileName}`,
    publicId: `local:${safeSubfolder}/${fileName}`,
  };
}

async function deleteStoredImage(publicId) {
  if (!publicId || typeof publicId !== 'string') return;

  if (publicId.startsWith('local:')) {
    const relativePath = publicId.slice('local:'.length);
    const uploadsBase = path.resolve(__dirname, '..', 'uploads');
    const resolvedTarget = path.resolve(uploadsBase, relativePath);
    if (resolvedTarget.startsWith(uploadsBase) && fs.existsSync(resolvedTarget)) {
      await fs.promises.unlink(resolvedTarget).catch(() => {});
    }
    return;
  }

  if (isCloudinaryConfigured()) {
    configureCloudinary();
    await cloudinary.uploader.destroy(publicId).catch(() => {});
  }
}

module.exports = {
  uploadImageBuffer,
  deleteStoredImage,
};
