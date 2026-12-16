const express = require('express');
const { protectAdmin } = require('../middleware/authMiddleware');
const {
  getAdminCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} = require('../controllers/categoryController');
const {
  getAdminProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');
const { updateBanner } = require('../controllers/bannerController');
const { getDashboardStats } = require('../controllers/dashboardController');
const { handleImageUpload } = require('../controllers/uploadController');
const { upload } = require('../middleware/uploadMiddleware');

const router = express.Router();

// Protect all /api/admin/* endpoints
router.use(protectAdmin);

// Dashboard
router.get('/dashboard/stats', getDashboardStats);

// Admin Categories
router.get('/categories', getAdminCategories);
router.post('/categories', createCategory);
router.put('/categories/:id', updateCategory);
router.delete('/categories/:id', deleteCategory);

// Admin Products
router.get('/products', getAdminProducts);
router.post('/products', createProduct);
router.put('/products/:id', updateProduct);
router.delete('/products/:id', deleteProduct);

// Admin Homepage Banner
router.put('/banner', updateBanner);

// Admin Image Upload (accepts single or multiple files under field name "images")
router.post('/upload', upload.array('images', 10), handleImageUpload);

module.exports = router;
