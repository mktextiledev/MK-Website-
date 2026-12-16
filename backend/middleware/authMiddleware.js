const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

const ADMIN_COOKIE_NAME = 'mk_admin_token';

const protectAdmin = asyncHandler(async (req, _res, next) => {
  let token = req.cookies?.[ADMIN_COOKIE_NAME];

  if (!token && req.headers.authorization?.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    throw new AppError('Authentication required. Please log in as administrator.', 401);
  }

  if (!process.env.JWT_SECRET) {
    throw new AppError('Server authentication configuration error.', 500);
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    throw new AppError('Invalid or expired session. Please log in again.', 401);
  }

  const admin = await Admin.findById(decoded.id).select('_id name email createdAt');
  if (!admin) {
    throw new AppError('Administrator account not found. Authorization denied.', 401);
  }

  req.admin = admin;
  next();
});

module.exports = { protectAdmin, ADMIN_COOKIE_NAME };
