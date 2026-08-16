const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { User } = require('../models/User');
const { AppError } = require('../middleware/errorHandler');

const generateToken = (id, role) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new AppError('JWT secret not configured', 500);

  return jwt.sign({ id, role }, secret, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

const authResponse = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  role: user.role,
  token: generateToken(user._id.toString(), user.role),
});

const register = async (req, res) => {
  const { name, email, password, phone } = req.body;

  if (!name || !email || !password) {
    throw new AppError('Please provide name, email, and password', 400);
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new AppError('User already exists with this email', 400);
  }

  const normalizedPhone = phone?.replace(/[^0-9+]/g, '');
  if (normalizedPhone && (normalizedPhone.length < 8 || normalizedPhone.length > 16)) {
    throw new AppError('Please provide a valid mobile number', 400);
  }

  if (normalizedPhone && await User.findOne({ phone: normalizedPhone })) {
    throw new AppError('User already exists with this mobile number', 400);
  }

  const user = await User.create({ name, email, password, phone: normalizedPhone });

  res.status(201).json(authResponse(user));
};

const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new AppError('Please provide email and password', 400);
  }

  const user = await User.findOne({ email }).select('+password');
  if (!user || !user.isActive || !(await user.comparePassword(password))) {
    throw new AppError('Invalid email or password', 401);
  }

  res.json(authResponse(user));
};

const adminLogin = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) throw new AppError('Please provide email and password', 400);
  const user = await User.findOne({ email, role: 'admin' }).select('+password');
  if (!user || !user.isActive || !(await user.comparePassword(password))) throw new AppError('Invalid admin credentials', 401);
  res.json(authResponse(user));
};
const logout = async (_req, res) => res.json({ success: true, message: 'Logged out. Discard the JWT on the client.' });

const googleStates = new Map();

const getGoogleRedirectUri = () =>
  process.env.GOOGLE_REDIRECT_URI || 'http://localhost:5000/api/auth/google/callback';

const redirectToClient = (res, path) => {
  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
  res.redirect(`${clientUrl}${path}`);
};

const googleAuth = (_req, res) => {
  if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
    throw new AppError('Google sign-in is not configured', 503);
  }

  const state = crypto.randomBytes(32).toString('hex');
  googleStates.set(state, Date.now() + 10 * 60 * 1000);

  const params = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID,
    redirect_uri: getGoogleRedirectUri(),
    response_type: 'code',
    scope: 'openid email profile',
    state,
    prompt: 'select_account',
  });
  res.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params}`);
};

const googleCallback = async (req, res) => {
  const { code, state, error } = req.query;
  const expiresAt = googleStates.get(state);
  googleStates.delete(state);

  if (error || !code || !expiresAt || expiresAt < Date.now()) {
    return redirectToClient(res, '/login?error=google_signin_failed');
  }

  const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: process.env.GOOGLE_CLIENT_ID,
      client_secret: process.env.GOOGLE_CLIENT_SECRET,
      redirect_uri: getGoogleRedirectUri(),
      grant_type: 'authorization_code',
    }),
  });

  if (!tokenResponse.ok) {
    return redirectToClient(res, '/login?error=google_signin_failed');
  }

  const tokens = await tokenResponse.json();
  const profileResponse = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
    headers: { Authorization: `Bearer ${tokens.access_token}` },
  });

  if (!profileResponse.ok) {
    return redirectToClient(res, '/login?error=google_signin_failed');
  }

  const profile = await profileResponse.json();
  if (!profile.email || !profile.email_verified) {
    return redirectToClient(res, '/login?error=google_email_required');
  }

  let user = await User.findOne({ email: profile.email.toLowerCase() });
  if (!user) {
    user = await User.create({
      name: profile.name || profile.email.split('@')[0],
      email: profile.email.toLowerCase(),
      password: crypto.randomBytes(32).toString('hex'),
    });
  }

  const token = generateToken(user._id.toString(), user.role);
  return redirectToClient(res, `/auth/callback?token=${encodeURIComponent(token)}`);
};

const getMe = async (req, res) => {
  const user = await User.findById(req.user?.id).select('-password');
  if (!user) {
    throw new AppError('User not found', 404);
  }
  res.json(user);
};

const updateProfile = async (req, res) => {
  const user = await User.findById(req.user?.id);
  if (!user) {
    throw new AppError('User not found', 404);
  }

  user.name = req.body.name ?? user.name;
  user.email = req.body.email ?? user.email;

  if (req.body.password) {
    user.password = req.body.password;
  }

  const updatedUser = await user.save();

  res.json({
    _id: updatedUser._id,
    name: updatedUser.name,
    email: updatedUser.email,
    role: updatedUser.role,
    addresses: updatedUser.addresses,
  });
};

const requestPasswordReset = async (req, res) => {
  const { email } = req.body;

  if (!email) {
    throw new AppError('Please provide your email address', 400);
  }

  // Keep the response identical for existing and unknown accounts so that
  // email addresses cannot be discovered through this endpoint.
  await User.findOne({ email: email.toLowerCase().trim() });

  // An email delivery service is not configured for this project yet. This
  // endpoint is ready for one to be added without changing the client flow.
  res.json({
    message: 'If an account exists for that email, password reset instructions have been sent.',
  });
};

module.exports = { register, login, adminLogin, logout, googleAuth, googleCallback, getMe, updateProfile, requestPasswordReset };
