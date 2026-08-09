const dotenv = require('dotenv');
const mongoose = require('mongoose');
const { User } = require('../models/User');
const { connectDB } = require('../config/db');

dotenv.config();

const parseEnvUser = () => {
  if (!process.env.CREATE_USER_NAME) return null;

  return {
    name: process.env.CREATE_USER_NAME,
    email: process.env.CREATE_USER_EMAIL,
    password: process.env.CREATE_USER_PASSWORD,
    role: process.env.CREATE_USER_ROLE || 'customer',
  };
};

const validateUserData = ({ name, email, password }) => {
  if (!name || !email || !password) {
    return 'Name, email, and password are required.';
  }
  if (password.length < 6) {
    return 'Password must be at least 6 characters long.';
  }
  return null;
};

const createUserFromData = async ({ name, email, password, role = 'customer' }) => {
  const validationError = validateUserData({ name, email, password });
  if (validationError) {
    console.error(`Invalid user data for ${email || 'unknown'}: ${validationError}`);
    return;
  }
  if (!name || !email || !password) {
    console.log('Skipping invalid user entry:', { name, email, role });
    return;
  }

  const existing = await User.findOne({ email }).select('+password');
  if (existing) {
    let updated = false;

    if (existing.name !== name) {
      existing.name = name;
      updated = true;
    }

    if (existing.role !== role) {
      existing.role = role;
      updated = true;
    }

    if (!(await existing.comparePassword(password))) {
      existing.password = password;
      updated = true;
    }

    if (updated) {
      await existing.save();
      console.log(`Updated user: ${email}`);
    } else {
      console.log(`No changes for existing user: ${email}`);
    }

    return;
  }

  console.log(password, typeof(password));
  const user = await User.create({ name, email, password, role });
  console.log('User created successfully:', {
    _id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
  });
};

const usage = () => {
  console.log('Usage:');
  console.log('  1) Set env variables and run `npm run create-user`');
  console.log('     Example env vars:');
  console.log('       CREATE_USER_NAME=Admin User');
  console.log('       CREATE_USER_EMAIL=admin@example.com');
  console.log('       CREATE_USER_PASSWORD=admin123');
  console.log('       CREATE_USER_ROLE=admin');
  console.log('     Note: password must be at least 6 characters long.');
  console.log('  2) Or pass args directly: node src/scripts/createUser.js "Admin User" admin@example.com admin123 admin');
};

const run = async () => {
  await connectDB();

  const envUser = parseEnvUser();
  if (envUser) {
    await createUserFromData(envUser);
  } else {
    const args = process.argv.slice(2);
    if (args.length > 0) {
      const [name, email, password, role = 'customer'] = args;
      await createUserFromData({ name, email, password, role });
    } else {
      console.error('No CREATE_USER_* env vars found and no arguments were provided.');
      usage();
      process.exit(1);
    }
  }

  await mongoose.disconnect();
};

run().catch((err) => {
  console.error('Error creating user:', err);
  process.exit(1);
});
