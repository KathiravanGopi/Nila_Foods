const { Order } = require('../models/Order');
const { Product } = require('../models/Product');
const { AppError } = require('../middleware/errorHandler');

const createOrder = async (req, res) => {
  const { items, shippingAddress, paymentMethod, notes } = req.body;

  if (!items?.length || !shippingAddress) {
    throw new AppError('Items and shipping address are required', 400);
  }

  let subtotal = 0;
  const orderItems = [];

  for (const item of items) {
    const product = await Product.findById(item.product);
    if (!product || !product.isActive) {
      throw new AppError(`Product not found: ${item.product}`, 404);
    }
    if (product.stock < item.quantity) {
      throw new AppError(`Insufficient stock for ${product.name}`, 400);
    }

    orderItems.push({
      product: product._id,
      name: product.name,
      price: product.price,
      quantity: item.quantity,
      image: product.images[0],
    });

    subtotal += product.price * item.quantity;
    product.stock -= item.quantity;
    await product.save();
  }

  const shippingCost = subtotal >= 500 ? 0 : 50;
  const total = subtotal + shippingCost;

  const order = await Order.create({
    user: req.user.id,
    items: orderItems,
    shippingAddress,
    subtotal,
    shippingCost,
    total,
    paymentMethod,
    notes,
  });

  res.status(201).json(order);
};

const getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.json(orders);
};

const getOrderById = async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (!order) {
    throw new AppError('Order not found', 404);
  }

  if (order.user.toString() !== req.user.id && req.user.role !== 'admin') {
    throw new AppError('Not authorized to view this order', 403);
  }

  res.json(order);
};

const getAllOrders = async (_req, res) => {
  const orders = await Order.find()
    .populate('user', 'name email')
    .sort({ createdAt: -1 });

  res.json(orders);
};

const updateOrderStatus = async (req, res) => {
  const { status, paymentStatus } = req.body;

  const order = await Order.findById(req.params.id);
  if (!order) {
    throw new AppError('Order not found', 404);
  }

  if (status) order.status = status;
  if (paymentStatus) order.paymentStatus = paymentStatus;

  await order.save();
  res.json(order);
};

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
};
