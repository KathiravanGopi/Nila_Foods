const express = require('express');
const {
  createProduct,
  deleteProduct,
  getAllProductsAdmin,
  getProductById,
  getProductBySlug,
  getProducts,
  getFeaturedProducts,
  updateProductStatus,
  updateProduct,
} = require('../controllers/productController');
const { admin, protect } = require('../middleware/auth');
const { asyncHandler } = require('../utils/asyncHandler');

const router = express.Router();

router.get('/', asyncHandler(getProducts));
router.get('/featured', asyncHandler(getFeaturedProducts));
router.get('/search', asyncHandler(getProducts));
router.get('/admin/all', protect, admin, asyncHandler(getAllProductsAdmin));
router.get('/slug/:slug', asyncHandler(getProductBySlug));
router.get('/:id', asyncHandler(getProductById));
router.post('/', protect, admin, asyncHandler(createProduct));
router.put('/:id', protect, admin, asyncHandler(updateProduct));
router.patch('/:id/status', protect, admin, asyncHandler(updateProductStatus));
router.delete('/:id', protect, admin, asyncHandler(deleteProduct));

module.exports = router;
