const mongoose = require('mongoose');
const enquirySchema = new mongoose.Schema({ name: { type: String, required: true }, phone: String, email: String, message: { type: String, required: true }, status: { type: String, enum: ['new', 'read', 'resolved'], default: 'new' } }, { timestamps: true }); module.exports = { Enquiry: mongoose.model('Enquiry', enquirySchema) };
