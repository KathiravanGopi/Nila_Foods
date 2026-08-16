const { Enquiry } = require('../models/Enquiry'); const { AppError } = require('../middleware/errorHandler');
const createEnquiry = async (req, res) => { const { name, message, email, phone } = req.body; if (!name || !message) throw new AppError('Name and message are required', 400); const enquiry = await Enquiry.create({ name, message, email, phone }); res.status(201).json({ message: 'Enquiry received', data: enquiry }); };
const listEnquiries = async (_req, res) => res.json({ data: await Enquiry.find().sort({ createdAt: -1 }) });
module.exports = { createEnquiry, listEnquiries };
