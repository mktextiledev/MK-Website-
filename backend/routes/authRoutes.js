const express = require('express');
const { loginAdmin, getCurrentAdmin, logoutAdmin } = require('../controllers/authController');
const { protectAdmin } = require('../middleware/authMiddleware');
const { loginLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

router.post('/login', loginLimiter, loginAdmin);
router.get('/me', protectAdmin, getCurrentAdmin);
router.post('/logout', logoutAdmin);

module.exports = router;
