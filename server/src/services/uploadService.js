const { v2: cloudinary } = require('cloudinary');
cloudinary.config({ cloud_name: process.env.CLOUDINARY_CLOUD_NAME, api_key: process.env.CLOUDINARY_API_KEY, api_secret: process.env.CLOUDINARY_API_SECRET });
const uploadBuffer = (buffer, folder = 'nila-foods') => new Promise((resolve, reject) => cloudinary.uploader.upload_stream({ folder, resource_type: 'image' }, (error, result) => error ? reject(error) : resolve({ url: result.secure_url, publicId: result.public_id })).end(buffer));
const removeImage = (publicId) => cloudinary.uploader.destroy(publicId);
module.exports = { uploadBuffer, removeImage };
