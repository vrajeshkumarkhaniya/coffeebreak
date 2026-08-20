import Contact from '../models/Contact.js';
import { sendSuccess, sendError } from '../utils/sendResponse.js';

// @desc Submit contact form
// @route POST /api/contact
export const submitContact = async (req, res, next) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !message) {
      return sendError(res, 400, 'Name, email, and message are required');
    }

    const contact = await Contact.create({
      name,
      email,
      phone: phone || '',
      subject: subject || 'General Inquiry',
      message
    });

    return sendSuccess(res, 201, 'Thank you! Your message has been sent successfully.', contact);
  } catch (error) {
    next(error);
  }
};

// @desc Get contact messages (Admin)
// @route GET /api/contact
export const getContactMessages = async (req, res, next) => {
  try {
    const messages = await Contact.find({}).sort({ createdAt: -1 });
    return sendSuccess(res, 200, 'Contact messages fetched', messages);
  } catch (error) {
    next(error);
  }
};

// @desc Update message status (Admin)
// @route PUT /api/contact/:id/status
export const updateContactStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const contact = await Contact.findById(req.params.id);
    if (!contact) return sendError(res, 404, 'Contact message not found');

    if (status) contact.status = status;
    await contact.save();

    return sendSuccess(res, 200, 'Message status updated', contact);
  } catch (error) {
    next(error);
  }
};
