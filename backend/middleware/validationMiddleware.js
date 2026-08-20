import { sendError } from '../utils/sendResponse.js';

export const validateRegister = (req, res, next) => {
  const nameVal = req.body.fullName || req.body.name;
  const { email, phone, password, confirmPassword } = req.body;
  const errors = [];

  if (!nameVal || !nameVal.trim()) errors.push('Full name is required');
  if (!email || !email.trim()) {
    errors.push('Email is required');
  } else if (!/\S+@\S+\.\S+/.test(email)) {
    errors.push('Invalid email format');
  }

  if (!phone || !phone.trim()) {
    errors.push('Phone number is required');
  } else if (!/^\+91\d{10}$/.test(phone.trim())) {
    errors.push('Invalid Indian phone number. Must be +91 followed by exactly 10 digits');
  }

  if (!password) {
    errors.push('Password is required');
  } else if (password.length < 6) {
    errors.push('Password must be at least 6 characters');
  }
  if (confirmPassword !== undefined && password !== confirmPassword) {
    errors.push('Passwords do not match');
  }

  if (errors.length > 0) {
    return sendError(res, 400, errors[0], errors);
  }
  next();
};

export const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  const errors = [];

  if (!email || !email.trim()) errors.push('Email is required');
  if (!password) errors.push('Password is required');

  if (errors.length > 0) {
    return sendError(res, 400, 'Validation failed', errors);
  }
  next();
};
