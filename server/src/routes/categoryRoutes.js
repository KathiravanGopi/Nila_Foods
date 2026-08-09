const express = require('express');
const {
  createCategory,
  deleteCategory,
  getCategories,
  getCategoryBySlug,
  updateCategory,
} = require('../controllers/categoryController');
const { admin, protect } = require('../middleware/auth');
const { asyncHandler } = require('../utils/asyncHandler');

const router = express.Router();

router.get('/', asyncHandler(getCategories));
router.get('/:slug', asyncHandler(getCategoryBySlug));
router.post('/', protect, admin, asyncHandler(createCategory));
router.put('/:id', protect, admin, asyncHandler(updateCategory));
router.delete('/:id', protect, admin, asyncHandler(deleteCategory));

module.exports = router;
