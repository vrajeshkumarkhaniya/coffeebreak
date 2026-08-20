import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { sendError } from '../utils/sendResponse.js';

export const protect = async (req, res, next) => {
  let token;

  // Check header or cookie
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.cookies && req.cookies.jwt) {
    token = req.cookies.jwt;
  }

  if (!token) {
    return sendError(res, 401, 'Not authorized, token missing');
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) {
      return sendError(res, 401, 'User no longer exists');
    }
    next();
  } catch (error) {
    return sendError(res, 401, 'Not authorized, invalid token');
  }
};
