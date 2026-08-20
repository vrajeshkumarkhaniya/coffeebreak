import { sendError } from '../utils/sendResponse.js';

export const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    return sendError(res, 403, 'Access denied, admin authorization required');
  }
};
