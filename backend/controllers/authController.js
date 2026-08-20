import User from '../models/User.js';
import { generateToken } from '../utils/generateToken.js';
import { sendSuccess, sendError } from '../utils/sendResponse.js';

// @desc Register user
// @route POST /api/auth/register
export const registerUser = async (req, res, next) => {
  try {
    const { fullName, name, email, phone, password } = req.body;
    const finalFullName = fullName || name || '';
    const formattedPhone = (phone || '').trim();

    const userExists = await User.findOne({ email: email.toLowerCase() });
    if (userExists) {
      return sendError(res, 400, 'Email already registered');
    }

    if (formattedPhone) {
      const phoneExists = await User.findOne({ phone: formattedPhone });
      if (phoneExists) {
        return sendError(res, 400, 'Phone number already registered');
      }
    }

    const user = await User.create({
      fullName: finalFullName,
      email: email.toLowerCase(),
      phone: formattedPhone,
      password,
      role: 'user' // Public registration strictly creates standard user
    });

    const token = generateToken(res, user._id);

    return sendSuccess(res, 201, 'User registered successfully', {
      _id: user._id,
      fullName: user.fullName,
      name: user.fullName,
      email: user.email,
      phone: user.phone,
      role: user.role,
      token
    });
  } catch (error) {
    next(error);
  }
};

// @desc Login user
// @route POST /api/auth/login
export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user || !(await user.matchPassword(password))) {
      return sendError(res, 401, 'Invalid email or password');
    }

    const token = generateToken(res, user._id);

    return sendSuccess(res, 200, 'Login successful', {
      _id: user._id,
      fullName: user.fullName,
      name: user.fullName,
      email: user.email,
      phone: user.phone,
      role: user.role,
      token
    });
  } catch (error) {
    next(error);
  }
};

// @desc Logout user
// @route POST /api/auth/logout
export const logoutUser = async (req, res) => {
  res.cookie('jwt', '', {
    httpOnly: true,
    expires: new Date(0)
  });
  return sendSuccess(res, 200, 'Logged out successfully');
};

// @desc Get current user profile
// @route GET /api/auth/me
export const getUserProfile = async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');
  return sendSuccess(res, 200, 'User profile fetched', user);
};

// @desc Update user profile
// @route PUT /api/auth/profile
export const updateUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return sendError(res, 404, 'User not found');

    const { fullName, name, phone, email } = req.body;
    const finalFullName = fullName || name;

    if (email && email.toLowerCase() !== user.email) {
      const emailExists = await User.findOne({ email: email.toLowerCase() });
      if (emailExists) {
        return sendError(res, 400, 'Email is already in use by another account');
      }
      user.email = email.toLowerCase();
    }

    if (finalFullName) user.fullName = finalFullName;
    if (phone !== undefined) user.phone = phone;

    const updatedUser = await user.save();

    return sendSuccess(res, 200, 'Profile updated successfully', {
      _id: updatedUser._id,
      fullName: updatedUser.fullName,
      name: updatedUser.fullName,
      email: updatedUser.email,
      phone: updatedUser.phone,
      role: updatedUser.role
    });
  } catch (error) {
    next(error);
  }
};

// @desc Change user password
// @route PUT /api/auth/change-password
export const changeUserPassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword, confirmNewPassword } = req.body;

    if (newPassword !== confirmNewPassword) {
      return sendError(res, 400, 'New passwords do not match');
    }
    if (!newPassword || newPassword.length < 6) {
      return sendError(res, 400, 'New password must be at least 6 characters');
    }

    const user = await User.findById(req.user._id);
    if (!user || !(await user.matchPassword(currentPassword))) {
      return sendError(res, 400, 'Current password is incorrect');
    }

    user.password = newPassword;
    await user.save();

    return sendSuccess(res, 200, 'Password changed successfully');
  } catch (error) {
    next(error);
  }
};
