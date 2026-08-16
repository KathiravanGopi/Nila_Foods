const { uploadBuffer, removeImage } = require('../services/uploadService'); const { AppError } = require('../middleware/errorHandler');
const uploadImages = async (req, res) => { if (!process.env.CLOUDINARY_CLOUD_NAME) throw new AppError('Cloudinary is not configured', 503); if (!req.files?.length) throw new AppError('At least one image is required', 400); const images = await Promise.all(req.files.map((file) => uploadBuffer(file.buffer))); res.status(201).json({ success: true, data: images }); };
const deleteImage = async (req, res) => { if (!req.body.publicId) throw new AppError('publicId is required', 400); await removeImage(req.body.publicId); res.json({ success: true, message: 'Image deleted' }); };
module.exports = { uploadImages, deleteImage };
