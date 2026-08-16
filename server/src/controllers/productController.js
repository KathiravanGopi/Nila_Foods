const { Product } = require('../models/Product');
const { AppError } = require('../middleware/errorHandler');

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');

const getProducts = async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 12));
  const skip = (page - 1) * limit;

  const filter = { isActive: true };

  if (req.query.category) filter.category = req.query.category;
  if (req.query.featured === 'true') filter.$or = [{ featured: true }, { isFeatured: true }];
  if (req.query.productType) filter.productType = req.query.productType;
  if (req.query.inStock === 'true') filter.stock = { $gt: 0 };
  if (req.query.minPrice || req.query.maxPrice) filter.price = { ...(req.query.minPrice && { $gte: Number(req.query.minPrice) }), ...(req.query.maxPrice && { $lte: Number(req.query.maxPrice) }) };
  if (req.query.search) {
    filter.$text = { $search: req.query.search };
  }

  const sortMap = { price_asc: { price: 1 }, price_desc: { price: -1 }, oldest: { createdAt: 1 }, newest: { createdAt: -1 }, rating: { rating: -1 } };
  const [products, total] = await Promise.all([
    Product.find(filter)
      .populate('category', 'name slug')
      .sort(sortMap[req.query.sort] || sortMap.newest)
      .skip(skip)
      .limit(limit),
    Product.countDocuments(filter),
  ]);

  res.json({
    products,
    page,
    pages: Math.ceil(total / limit),
    total,
    limit,
    totalPages: Math.ceil(total / limit),
  });
};

const getFeaturedProducts = async (req, res) => {
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 8));
  const products = await Product.find({ isActive: true, $or: [{ featured: true }, { isFeatured: true }] }).populate('category', 'name slug').sort({ createdAt: -1 }).limit(limit);
  res.json({ products, page: 1, pages: 1, total: products.length, limit, totalPages: 1 });
};
const updateProductStatus = async (req, res) => { const product = await Product.findByIdAndUpdate(req.params.id, { isActive: Boolean(req.body.isActive) }, { new: true }); if (!product) throw new AppError('Product not found', 404); res.json({ success: true, data: product }); };

const getProductBySlug = async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug, isActive: true }).populate(
    'category',
    'name slug'
  );

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  res.json(product);
};

const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id).populate('category', 'name slug');

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  res.json(product);
};

const createProduct = async (req, res) => {
  const data = { ...req.body };
  if (!data.slug && data.name) {
    data.slug = slugify(data.name);
  }

  const product = await Product.create(data);
  res.status(201).json(product);
};

const updateProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  res.json(product);
};

const deleteProduct = async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  res.json({ message: 'Product removed' });
};

const getAllProductsAdmin = async (_req, res) => {
  const products = await Product.find()
    .populate('category', 'name slug')
    .sort({ createdAt: -1 });

  res.json(products);
};

module.exports = {
  getProducts,
  getProductBySlug,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getAllProductsAdmin,
  getFeaturedProducts,
  updateProductStatus,
};
