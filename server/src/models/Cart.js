const mongoose = require('mongoose');
const cartSchema = new mongoose.Schema({ user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', unique: true, required: true }, items: [{ product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true }, variant: mongoose.Schema.Types.ObjectId, quantity: { type: Number, min: 1, required: true } }] }, { timestamps: true });
module.exports = { Cart: mongoose.model('Cart', cartSchema) };
