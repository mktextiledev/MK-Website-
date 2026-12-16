const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { hasValidImageMagicBytes } = require('../middleware/uploadMiddleware');
const { uploadImageBuffer } = require('../services/cloudinaryService');

// POST /api/admin/upload (Protected)
const handleImageUpload = asyncHandler(async (req, res) => {
  const files = req.files?.length ? req.files : req.file ? [req.file] : [];

  if (files.length === 0) {
    throw new AppError('Please select at least one image file to upload.', 400);
  }

  for (const file of files) {
    if (!hasValidImageMagicBytes(file.buffer, file.mimetype)) {
      throw new AppError(
        `File "${file.originalname}" is corrupted or is not a valid JPG, PNG or WEBP image.`,
        400
      );
    }
  }

  const folder = req.body.folder || 'general';
  const uploaded = await Promise.all(
    files.map((file) => uploadImageBuffer(file.buffer, file.mimetype, folder))
  );

  res.status(200).json({
    success: true,
    image: uploaded[0],
    images: uploaded,
  });
});

module.exports = { handleImageUpload };
