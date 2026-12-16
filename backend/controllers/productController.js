const mongoose = require('mongoose');
const Product = require('../models/Product');
const Category = require('../models/Category');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const slugify = require('../utils/slugify');
const { deleteStoredImage } = require('../services/cloudinaryService');

function escapeRegex(str = '') {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function normalizeStringArray(input) {
  if (!input) return [];
  if (Array.isArray(input)) {
    return input.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof input === 'string') {
    return input
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function normalizeSpecifications(input) {
  if (!input) return [];
  if (Array.isArray(input)) {
    return input
      .map((item) => {
        if (!item) return null;
        if (typeof item === 'string') {
          const [label, ...rest] = item.split(':');
          if (!label || rest.length === 0) {
            return { label: 'Specification', value: item.trim() };
          }
          return { label: label.trim(), value: rest.join(':').trim() };
        }
        const label = String(item.label || '').trim();
        const value = String(item.value || '').trim();
        if (!label && !value) return null;
        return { label: label || 'Detail', value: value || '-' };
      })
      .filter(Boolean);
  }
  return [];
}

function normalizeImages(images) {
  if (!Array.isArray(images)) return [];
  return images
    .filter((img) => img && typeof img.url === 'string' && img.url.trim())
    .map((img) => ({
      url: img.url.trim(),
      publicId: typeof img.publicId === 'string' ? img.publicId.trim() : '',
    }));
}

// GET /api/products (Public - only active products in active categories)
const getPublicProducts = asyncHandler(async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 12));
  const skip = (page - 1) * limit;

  const activeCategories = await Category.find({ isActive: true }).select('_id slug');
  const activeCategoryIds = activeCategories.map((c) => c._id);

  if (activeCategoryIds.length === 0) {
    const anyCategoryInDb = await Category.countDocuments();
    return res.status(200).json({
      success: true,
      products: [],
      hasSeededData: anyCategoryInDb > 0,
      pagination: { total: 0, page, limit, pages: 1 },
    });
  }

  const filter = {
    isActive: true,
    category: { $in: activeCategoryIds },
  };

  if (req.query.category) {
    const requestedCat = String(req.query.category).trim().toLowerCase();
    const matched = activeCategories.find(
      (c) => c.slug === requestedCat || String(c._id) === requestedCat
    );

    if (!matched) {
      return res.status(200).json({
        success: true,
        products: [],
        pagination: { total: 0, page, limit, pages: 1 },
      });
    }
    filter.category = matched._id;
  }

  if (req.query.search && String(req.query.search).trim()) {
    const safePattern = escapeRegex(String(req.query.search).trim());
    filter.$or = [
      { name: { $regex: safePattern, $options: 'i' } },
      { shortDescription: { $regex: safePattern, $options: 'i' } },
    ];
  }

  const [total, products] = await Promise.all([
    Product.countDocuments(filter),
    Product.find(filter)
      .populate('category', 'name slug isActive')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
  ]);

  const totalProductsInDb =
    products.length > 0 ? products.length : await Product.countDocuments();

  res.status(200).json({
    success: true,
    products,
    hasSeededData: totalProductsInDb > 0,
    pagination: {
      total,
      page,
      limit,
      pages: Math.max(1, Math.ceil(total / limit)),
    },
  });
});

// GET /api/products/:slug (Public - active product in active category only)
const getPublicProductBySlug = asyncHandler(async (req, res) => {
  const slug = String(req.params.slug || '')
    .toLowerCase()
    .trim();

  const product = await Product.findOne({ slug, isActive: true }).populate(
    'category',
    'name slug isActive'
  );

  if (!product || !product.category || !product.category.isActive) {
    throw new AppError('Product not found.', 404);
  }

  res.status(200).json({
    success: true,
    product,
  });
});

// GET /api/admin/products (Protected)
const getAdminProducts = asyncHandler(async (req, res) => {
  // Optional single-product fetch by query ?id=...
  if (req.query.id) {
    if (!mongoose.Types.ObjectId.isValid(req.query.id)) {
      throw new AppError('Invalid product ID.', 400);
    }
    const singleProduct = await Product.findById(req.query.id).populate(
      'category',
      'name slug isActive'
    );
    if (!singleProduct) {
      throw new AppError('Product not found.', 404);
    }
    return res.status(200).json({
      success: true,
      product: singleProduct,
    });
  }

  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 12));
  const skip = (page - 1) * limit;

  const filter = {};

  if (req.query.search && String(req.query.search).trim()) {
    const safePattern = escapeRegex(String(req.query.search).trim());
    filter.name = { $regex: safePattern, $options: 'i' };
  }

  if (req.query.category && req.query.category !== 'all') {
    if (!mongoose.Types.ObjectId.isValid(req.query.category)) {
      throw new AppError('Invalid category filter ID.', 400);
    }
    filter.category = req.query.category;
  }

  if (req.query.status === 'active') {
    filter.isActive = true;
  } else if (req.query.status === 'inactive') {
    filter.isActive = false;
  }

  const [total, products] = await Promise.all([
    Product.countDocuments(filter),
    Product.find(filter)
      .populate('category', 'name slug isActive')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
  ]);

  const totalProductsInDb =
    products.length > 0 ? products.length : await Product.countDocuments();

  res.status(200).json({
    success: true,
    products,
    hasSeededData: totalProductsInDb > 0,
    pagination: {
      total,
      page,
      limit,
      pages: Math.max(1, Math.ceil(total / limit)),
    },
  });
});

// POST /api/admin/products (Protected)
const createProduct = asyncHandler(async (req, res) => {
  const {
    name,
    slug: rawSlug,
    category,
    shortDescription,
    description,
    images,
    sizes,
    colours,
    specifications,
    customisationDetails,
    isActive,
  } = req.body;

  if (typeof name !== 'string' || name.trim().length < 2) {
    throw new AppError('Product name is required and must be at least 2 characters.', 400);
  }

  if (!category || !mongoose.Types.ObjectId.isValid(category)) {
    throw new AppError('Category selection is mandatory.', 400);
  }

  const selectedCategory = await Category.findById(category);
  if (!selectedCategory || !selectedCategory.isActive) {
    throw new AppError(
      'Only existing active categories can be selected for new products.',
      400
    );
  }

  const finalSlug = slugify(rawSlug || name);
  if (!finalSlug) {
    throw new AppError('Please provide a valid product name or slug.', 400);
  }

  const existing = await Product.findOne({ slug: finalSlug });
  if (existing) {
    throw new AppError(
      `A product with slug "${finalSlug}" already exists. Please use a unique slug.`,
      409
    );
  }

  const normalizedImages = normalizeImages(images);
  if (normalizedImages.length === 0) {
    throw new AppError('Please upload at least one product image.', 400);
  }

  const product = await Product.create({
    name: name.trim(),
    slug: finalSlug,
    category: selectedCategory._id,
    shortDescription: typeof shortDescription === 'string' ? shortDescription.trim() : '',
    description: typeof description === 'string' ? description.trim() : '',
    images: normalizedImages,
    sizes: normalizeStringArray(sizes),
    colours: normalizeStringArray(colours),
    specifications: normalizeSpecifications(specifications),
    customisationDetails:
      typeof customisationDetails === 'string' ? customisationDetails.trim() : '',
    isActive: typeof isActive === 'boolean' ? isActive : true,
  });

  const populated = await product.populate('category', 'name slug isActive');

  res.status(201).json({
    success: true,
    product: populated,
  });
});

// PUT /api/admin/products/:id (Protected)
const updateProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError('Invalid product ID.', 400);
  }

  const product = await Product.findById(id);
  if (!product) {
    throw new AppError('Product not found.', 404);
  }

  const {
    name,
    slug: rawSlug,
    category,
    shortDescription,
    description,
    images,
    sizes,
    colours,
    specifications,
    customisationDetails,
    isActive,
  } = req.body;

  if (name !== undefined) {
    if (typeof name !== 'string' || name.trim().length < 2) {
      throw new AppError('Product name must be at least 2 characters.', 400);
    }
    product.name = name.trim();
  }

  if (rawSlug !== undefined) {
    const candidateSlug = slugify(rawSlug);
    if (!candidateSlug) {
      throw new AppError('Product slug cannot be empty.', 400);
    }

    const duplicate = await Product.findOne({
      slug: candidateSlug,
      _id: { $ne: product._id },
    });
    if (duplicate) {
      throw new AppError(
        `Another product already uses slug "${candidateSlug}". Please choose a unique slug.`,
        409
      );
    }
    product.slug = candidateSlug;
  }

  if (category !== undefined) {
    if (!mongoose.Types.ObjectId.isValid(category)) {
      throw new AppError('Please select a valid category.', 400);
    }
    const isChangingCategory = String(product.category) !== String(category);
    const targetCategory = await Category.findById(category);
    if (!targetCategory) {
      throw new AppError('Selected category does not exist.', 400);
    }
    if (isChangingCategory && !targetCategory.isActive) {
      throw new AppError('Cannot assign product to an inactive category.', 400);
    }
    product.category = targetCategory._id;
  }

  if (shortDescription !== undefined) {
    product.shortDescription = typeof shortDescription === 'string' ? shortDescription.trim() : '';
  }

  if (description !== undefined) {
    product.description = typeof description === 'string' ? description.trim() : '';
  }

  if (images !== undefined) {
    const nextImages = normalizeImages(images);
    if (nextImages.length === 0) {
      throw new AppError('Product must have at least one image.', 400);
    }

    const nextPublicIds = new Set(nextImages.map((img) => img.publicId).filter(Boolean));
    const removedImages = product.images.filter(
      (oldImg) => oldImg.publicId && !nextPublicIds.has(oldImg.publicId)
    );

    await Promise.all(removedImages.map((img) => deleteStoredImage(img.publicId)));
    product.images = nextImages;
  }

  if (sizes !== undefined) {
    product.sizes = normalizeStringArray(sizes);
  }

  if (colours !== undefined) {
    product.colours = normalizeStringArray(colours);
  }

  if (specifications !== undefined) {
    product.specifications = normalizeSpecifications(specifications);
  }

  if (customisationDetails !== undefined) {
    product.customisationDetails =
      typeof customisationDetails === 'string' ? customisationDetails.trim() : '';
  }

  if (typeof isActive === 'boolean') {
    product.isActive = isActive;
  }

  await product.save();
  const populated = await product.populate('category', 'name slug isActive');

  res.status(200).json({
    success: true,
    product: populated,
  });
});

// DELETE /api/admin/products/:id (Protected)
const deleteProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError('Invalid product ID.', 400);
  }

  const product = await Product.findById(id);
  if (!product) {
    throw new AppError('Product not found.', 404);
  }

  await Promise.all(
    (product.images || [])
      .filter((img) => img.publicId)
      .map((img) => deleteStoredImage(img.publicId))
  );

  await product.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Product deleted successfully.',
  });
});

module.exports = {
  getPublicProducts,
  getPublicProductBySlug,
  getAdminProducts,
  createProduct,
  updateProduct,
  deleteProduct,
};
