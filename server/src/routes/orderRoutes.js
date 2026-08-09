const express = require('express');
const {
  createOrder,
  getAllOrders,
  getMyOrders,
  getOrderById,
  updateOrderStatus,
} = require('../controllers/orderController');
const { admin, protect } = require('../middleware/auth');
const { asyncHandler } = require('../utils/asyncHandler');

const router = express.Router();

router.post('/', protect, asyncHandler(createOrder));
router.get('/my', protect, asyncHandler(getMyOrders));
router.get('/admin/all', protect, admin, asyncHandler(getAllOrders));
router.get('/:id', protect, asyncHandler(getOrderById));
router.put('/:id/status', protect, admin, asyncHandler(updateOrderStatus));

module.exports = router;
