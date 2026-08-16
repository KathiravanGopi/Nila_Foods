const express = require('express');
const { getMe, googleAuth, googleCallback, login, adminLogin, logout, register, requestPasswordReset, updateProfile } = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const { asyncHandler } = require('../utils/asyncHandler');

const router = express.Router();

router.post('/register', asyncHandler(register));
router.post('/login', asyncHandler(login));
router.post('/admin/login', asyncHandler(adminLogin));
router.post('/logout', asyncHandler(logout));
router.post('/forgot-password', asyncHandler(requestPasswordReset));
router.get('/google', asyncHandler(googleAuth));
router.get('/google/callback', asyncHandler(googleCallback));
router.get('/me', protect, asyncHandler(getMe));
router.put('/profile', protect, asyncHandler(updateProfile));

module.exports = router;
