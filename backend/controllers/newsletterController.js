import Newsletter from '../models/Newsletter.js';
import { sendSuccess, sendError } from '../utils/sendResponse.js';

// @desc Subscribe to newsletter
// @route POST /api/newsletter
export const subscribeNewsletter = async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      return sendError(res, 400, 'A valid email address is required');
    }

    const existing = await Newsletter.findOne({ email: email.toLowerCase() });
    if (existing) {
      return sendSuccess(res, 200, 'You are already subscribed to our newsletter!');
    }

    await Newsletter.create({ email: email.toLowerCase() });
    return sendSuccess(res, 201, 'Subscribed to newsletter successfully!');
  } catch (error) {
    next(error);
  }
};

// @desc Get all newsletter subscribers (Admin)
// @route GET /api/newsletter
export const getSubscribers = async (req, res, next) => {
  try {
    const subscribers = await Newsletter.find({}).sort({ createdAt: -1 });
    return sendSuccess(res, 200, 'Newsletter subscribers fetched', subscribers);
  } catch (error) {
    next(error);
  }
};
