const dotenv = require('dotenv');
const mongoose = require('mongoose');
const { Category } = require('../models/Category');
const { Product } = require('../models/Product');
const { User } = require('../models/User');
const { connectDB } = require('../config/db');

dotenv.config();

const seed = async () => {
  await connectDB();

  await Promise.all([
    Product.deleteMany({}),
    Category.deleteMany({}),
    User.deleteMany({ email: 'admin@healthstore.com' }),
  ]);

  const categories = await Category.insertMany([
    { name: 'Natural Powders', slug: 'natural-powders', description: 'Organic herbal and spice powders' },
    { name: 'Essential Oils', slug: 'essential-oils', description: 'Pure cold-pressed oils' },
    { name: 'Supplements', slug: 'supplements', description: 'Natural health supplements' },
  ]);

  const [powders, oils] = categories;

  await Product.insertMany([
    {
      name: 'Ashwagandha Powder',
      slug: 'ashwagandha-powder',
      description: 'Pure organic ashwagandha root powder for stress relief and vitality.',
      price: 299,
      compareAtPrice: 399,
      category: powders._id,
      images: [],
      ingredients: '100% Organic Ashwagandha Root',
      usageInstructions: 'Mix 1 tsp with warm milk or water daily.',
      weight: '100g',
      stock: 50,
      featured: true,
    },
    {
      name: 'Turmeric Powder',
      slug: 'turmeric-powder',
      description: 'High-curcumin organic turmeric powder for immunity and wellness.',
      price: 199,
      category: powders._id,
      images: [],
      ingredients: '100% Organic Turmeric',
      weight: '200g',
      stock: 100,
      featured: true,
    },
    {
      name: 'Coconut Oil',
      slug: 'coconut-oil',
      description: 'Cold-pressed virgin coconut oil for cooking and skincare.',
      price: 349,
      category: oils._id,
      images: [],
      ingredients: '100% Pure Coconut',
      weight: '500ml',
      stock: 75,
      featured: true,
    },
    {
      name: 'Almond Oil',
      slug: 'almond-oil',
      description: 'Sweet almond oil for hair and skin nourishment.',
      price: 449,
      compareAtPrice: 549,
      category: oils._id,
      images: [],
      weight: '250ml',
      stock: 40,
      featured: false,
    },
  ]);

  await User.create({
    name: 'Admin',
    email: 'admin@healthstore.com',
    password: 'admin123',
    role: 'admin',
  });

  console.log('Seed data created successfully');
  console.log('Admin login: admin@healthstore.com / admin123');
  await mongoose.disconnect();
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
