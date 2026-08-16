const mongoose = require('mongoose');

const imageSchema = new mongoose.Schema({ url: { type: String, required: true }, publicId: String, altText: String }, { _id: false });
const variantSchema = new mongoose.Schema({ name: { type: String, required: true }, quantity: Number, unit: String, price: { type: Number, required: true, min: 0 }, compareAtPrice: Number, stock: { type: Number, min: 0, default: 0 }, sku: { type: String, trim: true } }, { _id: true });

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, required: true },
    shortDescription: { type: String, trim: true },
    price: { type: Number, required: true, min: 0 },
    compareAtPrice: { type: Number, min: 0 },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
    },
    productType: { type: String, trim: true, default: 'other' },
    images: [imageSchema],
    thumbnail: imageSchema,
    ingredients: { type: String },
    usageInstructions: { type: String },
    weight: { type: String },
    unit: { type: String },
    variants: [variantSchema],
    benefits: [String],
    preparationInstructions: String,
    caution: String,
    storageInstructions: String,
    shelfLife: String,
    expiryInfo: String,
    batchNumber: String,
    allergenInformation: String,
    dietaryInformation: String,
    tags: [String],
    sku: { type: String, trim: true, sparse: true, unique: true },
    discountPercentage: { type: Number, min: 0, max: 100, default: 0 },
    rating: { type: Number, min: 0, max: 5, default: 0 },
    reviewCount: { type: Number, min: 0, default: 0 },
    stock: { type: Number, required: true, min: 0, default: 0 },
    isActive: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

productSchema.index({ name: 'text', description: 'text', ingredients: 'text', tags: 'text' });
productSchema.index({ category: 1, isActive: 1 });
productSchema.index({ productType: 1, stock: 1 });

const Product = mongoose.model('Product', productSchema);

module.exports = { Product };
