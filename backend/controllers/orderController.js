import mongoose from 'mongoose';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import Cart from '../models/Cart.js';
import Coupon from '../models/Coupon.js';
import { sendSuccess, sendError } from '../utils/sendResponse.js';

// @desc Create new order
// @route POST /api/orders
export const createOrder = async (req, res, next) => {
  try {
    const { items, customerName, email, phone, address, city, postalCode, couponCode } = req.body;

    if (!items || items.length === 0) {
      return sendError(res, 400, 'No order items provided');
    }

    let subtotal = 0;
    const orderItems = [];

    // 1. Validate stock and calculate total
    for (const item of items) {
      const targetId = item.product || item._id || item.id;
      let product = null;

      if (targetId && mongoose.Types.ObjectId.isValid(targetId)) {
        product = await Product.findById(targetId);
      }

      if (!product && targetId) {
        product = await Product.findOne({
          $or: [
            { slug: targetId },
            { name: new RegExp(`^${targetId}$`, 'i') }
          ]
        });
      }

      if (!product) {
        return sendError(res, 404, `Product not found: ${item.name || targetId}`);
      }

      if (product.stock < item.quantity) {
        return sendError(res, 400, `Insufficient stock for ${product.name}. Available: ${product.stock}`);
      }

      const itemTotal = product.price * item.quantity;
      subtotal += itemTotal;

      orderItems.push({
        product: product._id,
        name: product.name,
        quantity: item.quantity,
        price: product.price,
        image: product.image
      });
    }

    // 2. Validate Coupon if provided
    let discountAmount = 0;
    let validCouponCode = '';

    if (couponCode) {
      const coupon = await Coupon.findOne({
        code: couponCode.toUpperCase(),
        active: true,
        expiryDate: { $gt: new Date() }
      });

      if (coupon) {
        if (subtotal >= coupon.minimumOrderAmount && coupon.usedCount < coupon.usageLimit) {
          if (coupon.discountType === 'percentage') {
            discountAmount = (subtotal * coupon.discountValue) / 100;
          } else {
            discountAmount = coupon.discountValue;
          }
          validCouponCode = coupon.code;
          coupon.usedCount += 1;
          await coupon.save();
        }
      }
    }

    const finalAmount = Math.max(0, subtotal - discountAmount);

    // Generate unique Order Number (CB-YYYYMMDD-XXXX)
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `CB-${dateStr}-${randomSuffix}`;

    // 3. Create Order
    const order = await Order.create({
      user: req.user._id,
      orderNumber,
      items: orderItems,
      customerName: customerName || req.user.fullName,
      email: email || req.user.email,
      phone: phone || req.user.phone,
      address: address || '123 Espresso Way',
      city: city || 'Manhattan',
      postalCode: postalCode || '10001',
      totalAmount: subtotal,
      discountAmount,
      finalAmount,
      coupon: validCouponCode,
      paymentMethod: 'Cash on Delivery / Pay at Counter',
      paymentStatus: 'Pending',
      orderStatus: 'Pending'
    });

    // 4. Reduce stock & update availability
    for (const item of orderItems) {
      const p = await Product.findById(item.product);
      if (p) {
        p.stock = Math.max(0, p.stock - item.quantity);
        if (p.stock === 0) p.available = false;
        await p.save();
      }
    }

    // 5. Clear User Cart
    const cart = await Cart.findOne({ user: req.user._id });
    if (cart) {
      cart.items = [];
      await cart.save();
    }

    return sendSuccess(res, 201, 'Order created successfully', order);
  } catch (error) {
    next(error);
  }
};

// @desc Get user orders
// @route GET /api/orders/my-orders
export const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    return sendSuccess(res, 200, 'User orders fetched', orders);
  } catch (error) {
    next(error);
  }
};

// @desc Get single order by ID
// @route GET /api/orders/:id
export const getOrderById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return sendError(res, 404, 'Order not found');
    }
    const order = await Order.findById(req.params.id);
    if (!order) return sendError(res, 404, 'Order not found');

    // Ensure user owns order or is admin
    if (order.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return sendError(res, 403, 'Not authorized to view this order');
    }

    return sendSuccess(res, 200, 'Order details fetched', order);
  } catch (error) {
    next(error);
  }
};

// @desc Get all orders (Admin)
// @route GET /api/orders
export const getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({}).populate('user', 'fullName email').sort({ createdAt: -1 });
    return sendSuccess(res, 200, 'All orders fetched', orders);
  } catch (error) {
    next(error);
  }
};

// @desc Update order status (Admin)
// @route PUT /api/orders/:id/status
export const updateOrderStatus = async (req, res, next) => {
  try {
    const { orderStatus, paymentStatus } = req.body;

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return sendError(res, 404, 'Order not found');
    }

    const order = await Order.findById(req.params.id);
    if (!order) return sendError(res, 404, 'Order not found');

    if (orderStatus) order.orderStatus = orderStatus;
    if (paymentStatus) order.paymentStatus = paymentStatus;

    const updatedOrder = await order.save();
    return sendSuccess(res, 200, 'Order status updated', updatedOrder);
  } catch (error) {
    next(error);
  }
};
