const multer = require('multer'); const { AppError } = require('./errorHandler');
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024, files: 6 }, fileFilter: (_req, file, cb) => /^image\/(jpeg|png|webp)$/.test(file.mimetype) ? cb(null, true) : cb(new AppError('Only JPG, PNG, and WEBP images are allowed', 400)) });
module.exports = { upload };
