const { Wishlist } = require('../models/Wishlist'); const { Product } = require('../models/Product'); const { AppError } = require('../middleware/errorHandler');
const getWishlist = async (req, res) => { const wishlist = await Wishlist.findOne({ user: req.user.id }).populate('products'); res.json({ items: wishlist?.products || [] }); };
const addWishlist = async (req, res) => { if (!await Product.exists({ _id: req.params.productId, isActive: true })) throw new AppError('Product not found', 404); await Wishlist.findOneAndUpdate({ user: req.user.id }, { $addToSet: { products: req.params.productId } }, { upsert: true }); return getWishlist(req, res); };
const removeWishlist = async (req, res) => { await Wishlist.findOneAndUpdate({ user: req.user.id }, { $pull: { products: req.params.productId } }); return getWishlist(req, res); };
module.exports = { getWishlist, addWishlist, removeWishlist };
