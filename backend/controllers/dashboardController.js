const Category = require('../models/Category');
const Product = require('../models/Product');
const asyncHandler = require('../utils/asyncHandler');

// GET /api/admin/dashboard/stats (Protected)
const getDashboardStats = asyncHandler(async (_req, res) => {
  const [totalCategories, totalProducts, activeProducts, recentProducts] = await Promise.all([
    Category.countDocuments(),
    Product.countDocuments(),
    Product.countDocuments({ isActive: true }),
    Product.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('category', 'name slug isActive')
      .select('name slug images category isActive createdAt'),
  ]);

  res.status(200).json({
    success: true,
    stats: {
      totalCategories,
      totalProducts,
      activeProducts,
      recentProducts,
    },
  });
});

module.exports = { getDashboardStats };
