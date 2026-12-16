const HomepageBanner = require('../models/HomepageBanner');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { deleteStoredImage } = require('../services/cloudinaryService');

const DEFAULT_BANNER_URL = '/images/hero-banner.jpg';

// GET /api/banner (Public)
const getBanner = asyncHandler(async (_req, res) => {
  const banner = await HomepageBanner.findOne().sort({ updatedAt: -1 });

  if (!banner) {
    return res.status(200).json({
      success: true,
      banner: {
        image: {
          url: DEFAULT_BANNER_URL,
          publicId: '',
        },
        isDefault: true,
      },
    });
  }

  res.status(200).json({
    success: true,
    banner,
  });
});

// PUT /api/admin/banner (Protected)
const updateBanner = asyncHandler(async (req, res) => {
  const { image } = req.body;

  if (!image || typeof image.url !== 'string' || !image.url.trim()) {
    throw new AppError('Please provide a valid banner image.', 400);
  }

  const newUrl = image.url.trim();
  const newPublicId = typeof image.publicId === 'string' ? image.publicId.trim() : '';

  let banner = await HomepageBanner.findOne().sort({ updatedAt: -1 });

  if (banner) {
    const oldPublicId = banner.image?.publicId;
    if (oldPublicId && oldPublicId !== newPublicId) {
      await deleteStoredImage(oldPublicId);
    }

    banner.image = {
      url: newUrl,
      publicId: newPublicId,
    };
    banner.updatedAt = new Date();
    await banner.save();
  } else {
    banner = await HomepageBanner.create({
      image: {
        url: newUrl,
        publicId: newPublicId,
      },
      updatedAt: new Date(),
    });
  }

  res.status(200).json({
    success: true,
    banner,
  });
});

module.exports = {
  getBanner,
  updateBanner,
  DEFAULT_BANNER_URL,
};
