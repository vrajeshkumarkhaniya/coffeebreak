import Coupon from '../models/Coupon.js';
import { sendSuccess, sendError } from '../utils/sendResponse.js';

// @desc Validate coupon for user cart
// @route POST /api/coupons/validate
export const validateCoupon = async (req, res, next) => {
  try {
    const { code, cartAmount } = req.body;

    if (!code) return sendError(res, 400, 'Coupon code is required');

    const coupon = await Coupon.findOne({
      code: code.toUpperCase(),
      active: true
    });

    if (!coupon) {
      return sendError(res, 404, 'Invalid or expired coupon code');
    }

    if (new Date(coupon.expiryDate) < new Date()) {
      return sendError(res, 400, 'This coupon has expired');
    }

    if (coupon.usedCount >= coupon.usageLimit) {
      return sendError(res, 400, 'Coupon usage limit has been reached');
    }

    if (cartAmount && Number(cartAmount) < coupon.minimumOrderAmount) {
      return sendError(
        res,
        400,
        `Minimum order amount of $${coupon.minimumOrderAmount.toFixed(2)} required for this coupon`
      );
    }

    let discountAmount = 0;
    if (coupon.discountType === 'percentage') {
      discountAmount = (Number(cartAmount || 0) * coupon.discountValue) / 100;
    } else {
      discountAmount = coupon.discountValue;
    }

    return sendSuccess(res, 200, 'Coupon applied successfully', {
      code: coupon.code,
      discountType: coupon.discountType,
      discountValue: coupon.discountValue,
      discountAmount: Number(discountAmount.toFixed(2))
    });
  } catch (error) {
    next(error);
  }
};

// @desc Get all coupons (Admin)
// @route GET /api/coupons
export const getAllCoupons = async (req, res, next) => {
  try {
    const coupons = await Coupon.find({}).sort({ createdAt: -1 });
    return sendSuccess(res, 200, 'Coupons fetched', coupons);
  } catch (error) {
    next(error);
  }
};

// @desc Create coupon (Admin)
// @route POST /api/coupons
export const createCoupon = async (req, res, next) => {
  try {
    const { code, discountType, discountValue, minimumOrderAmount, expiryDate, usageLimit } = req.body;

    const exists = await Coupon.findOne({ code: code.toUpperCase() });
    if (exists) return sendError(res, 400, 'Coupon code already exists');

    const coupon = await Coupon.create({
      code: code.toUpperCase(),
      discountType: discountType || 'percentage',
      discountValue: Number(discountValue),
      minimumOrderAmount: Number(minimumOrderAmount || 0),
      expiryDate: new Date(expiryDate),
      usageLimit: Number(usageLimit || 100)
    });

    return sendSuccess(res, 201, 'Coupon created successfully', coupon);
  } catch (error) {
    next(error);
  }
};

// @desc Update coupon (Admin)
// @route PUT /api/coupons/:id
export const updateCoupon = async (req, res, next) => {
  try {
    const coupon = await Coupon.findById(req.params.id);
    if (!coupon) return sendError(res, 404, 'Coupon not found');

    const fields = ['discountType', 'discountValue', 'minimumOrderAmount', 'expiryDate', 'active', 'usageLimit'];
    fields.forEach(field => {
      if (req.body[field] !== undefined) {
        coupon[field] = req.body[field];
      }
    });

    if (req.body.code) coupon.code = req.body.code.toUpperCase();

    const updated = await coupon.save();
    return sendSuccess(res, 200, 'Coupon updated successfully', updated);
  } catch (error) {
    next(error);
  }
};

// @desc Delete coupon (Admin)
// @route DELETE /api/coupons/:id
export const deleteCoupon = async (req, res, next) => {
  try {
    const coupon = await Coupon.findById(req.params.id);
    if (!coupon) return sendError(res, 404, 'Coupon not found');

    await Coupon.findByIdAndDelete(req.params.id);
    return sendSuccess(res, 200, 'Coupon deleted successfully');
  } catch (error) {
    next(error);
  }
};
