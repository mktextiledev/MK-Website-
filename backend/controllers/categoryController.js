const mongoose = require('mongoose');
const Category = require('../models/Category');
const Product = require('../models/Product');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const slugify = require('../utils/slugify');
const { deleteStoredImage } = require('../services/cloudinaryService');

// GET /api/categories (Public - active categories only)
const getPublicCategories = asyncHandler(async (_req, res) => {
  const categories = await Category.find({ isActive: true }).sort({ createdAt: 1 });
  const totalCount = categories.length > 0 ? categories.length : await Category.countDocuments();

  res.status(200).json({
    success: true,
    categories,
    hasSeededData: totalCount > 0,
  });
});

// GET /api/categories/:slug (Public - active category only)
const getPublicCategoryBySlug = asyncHandler(async (req, res) => {
  const slug = String(req.params.slug || '')
    .toLowerCase()
    .trim();
  const category = await Category.findOne({ slug, isActive: true });

  if (!category) {
    throw new AppError('Category not found.', 404);
  }

  res.status(200).json({
    success: true,
    category,
  });
});

// GET /api/admin/categories (Protected)
const getAdminCategories = asyncHandler(async (_req, res) => {
  const [categories, productCounts] = await Promise.all([
    Category.find().sort({ createdAt: 1 }).lean(),
    Product.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }]),
  ]);

  const countMap = new Map(productCounts.map((item) => [String(item._id), item.count]));

  const enriched = categories.map((cat) => ({
    ...cat,
    productCount: countMap.get(String(cat._id)) || 0,
  }));

  res.status(200).json({
    success: true,
    categories: enriched,
  });
});

// POST /api/admin/categories (Protected)
const createCategory = asyncHandler(async (req, res) => {
  const { name, slug: rawSlug, description, image, isActive } = req.body;

  if (typeof name !== 'string' || name.trim().length < 2) {
    throw new AppError('Category name is required and must be at least 2 characters.', 400);
  }

  const finalSlug = slugify(rawSlug || name);
  if (!finalSlug) {
    throw new AppError('Please provide a valid category name or slug.', 400);
  }

  const existing = await Category.findOne({ slug: finalSlug });
  if (existing) {
    throw new AppError(
      `A category with slug "${finalSlug}" already exists. Please use a unique slug.`,
      409
    );
  }

  if (!image || typeof image.url !== 'string' || !image.url.trim()) {
    throw new AppError('Category image is required.', 400);
  }

  const category = await Category.create({
    name: name.trim(),
    slug: finalSlug,
    description: typeof description === 'string' ? description.trim() : '',
    image: {
      url: image.url.trim(),
      publicId: typeof image.publicId === 'string' ? image.publicId.trim() : '',
    },
    isActive: typeof isActive === 'boolean' ? isActive : true,
  });

  res.status(201).json({
    success: true,
    category: {
      ...category.toObject(),
      productCount: 0,
    },
  });
});

// PUT /api/admin/categories/:id (Protected)
const updateCategory = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError('Invalid category ID.', 400);
  }

  const category = await Category.findById(id);
  if (!category) {
    throw new AppError('Category not found.', 404);
  }

  const { name, slug: rawSlug, description, image, isActive } = req.body;

  if (name !== undefined) {
    if (typeof name !== 'string' || name.trim().length < 2) {
      throw new AppError('Category name must be at least 2 characters.', 400);
    }
    category.name = name.trim();
  }

  if (rawSlug !== undefined || name !== undefined) {
    const candidateSlug = slugify(rawSlug !== undefined ? rawSlug : category.slug);
    if (!candidateSlug) {
      throw new AppError('Category slug cannot be empty.', 400);
    }

    const duplicate = await Category.findOne({
      slug: candidateSlug,
      _id: { $ne: category._id },
    });
    if (duplicate) {
      throw new AppError(
        `Another category already uses slug "${candidateSlug}". Please choose a different slug.`,
        409
      );
    }
    category.slug = candidateSlug;
  }

  if (description !== undefined) {
    category.description = typeof description === 'string' ? description.trim() : '';
  }

  if (typeof isActive === 'boolean') {
    category.isActive = isActive;
  }

  if (image && typeof image.url === 'string' && image.url.trim()) {
    const oldPublicId = category.image?.publicId;
    const newPublicId = typeof image.publicId === 'string' ? image.publicId.trim() : '';

    if (oldPublicId && oldPublicId !== newPublicId) {
      await deleteStoredImage(oldPublicId);
    }

    category.image = {
      url: image.url.trim(),
      publicId: newPublicId,
    };
  }

  await category.save();
  const productCount = await Product.countDocuments({ category: category._id });

  res.status(200).json({
    success: true,
    category: {
      ...category.toObject(),
      productCount,
    },
  });
});

// DELETE /api/admin/categories/:id (Protected)
const deleteCategory = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError('Invalid category ID.', 400);
  }

  const category = await Category.findById(id);
  if (!category) {
    throw new AppError('Category not found.', 404);
  }

  const assignedProductsCount = await Product.countDocuments({ category: category._id });
  if (assignedProductsCount > 0) {
    throw new AppError(
      `Cannot delete "${category.name}" because ${assignedProductsCount} product(s) are assigned to it. Please reassign or delete those products first.`,
      400
    );
  }

  if (category.image?.publicId) {
    await deleteStoredImage(category.image.publicId);
  }

  await category.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Category deleted successfully.',
  });
});

module.exports = {
  getPublicCategories,
  getPublicCategoryBySlug,
  getAdminCategories,
  createCategory,
  updateCategory,
  deleteCategory,
};
