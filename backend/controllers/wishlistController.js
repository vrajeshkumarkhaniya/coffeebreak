import Wishlist from '../models/Wishlist.js';
import Product from '../models/Product.js';
import { sendSuccess, sendError } from '../utils/sendResponse.js';

// @desc Get user wishlist
// @route GET /api/wishlist
export const getWishlist = async (req, res, next) => {
  try {
    let wishlist = await Wishlist.findOne({ user: req.user._id }).populate('products');

    if (!wishlist) {
      wishlist = await Wishlist.create({ user: req.user._id, products: [] });
    }

    return sendSuccess(res, 200, 'Wishlist fetched', wishlist.products);
  } catch (error) {
    next(error);
  }
};

// @desc Add product to wishlist
// @route POST /api/wishlist/:productId
export const addToWishlist = async (req, res, next) => {
  try {
    const { productId } = req.params;

    const product = await Product.findById(productId);
    if (!product) return sendError(res, 404, 'Product not found');

    let wishlist = await Wishlist.findOne({ user: req.user._id });
    if (!wishlist) {
      wishlist = new Wishlist({ user: req.user._id, products: [] });
    }

    if (!wishlist.products.includes(productId)) {
      wishlist.products.push(productId);
      await wishlist.save();
    }

    const updated = await Wishlist.findById(wishlist._id).populate('products');
    return sendSuccess(res, 200, 'Product added to wishlist', updated.products);
  } catch (error) {
    next(error);
  }
};

// @desc Remove product from wishlist
// @route DELETE /api/wishlist/:productId
export const removeFromWishlist = async (req, res, next) => {
  try {
    const { productId } = req.params;

    const wishlist = await Wishlist.findOne({ user: req.user._id });
    if (!wishlist) return sendError(res, 404, 'Wishlist not found');

    wishlist.products = wishlist.products.filter(p => p.toString() !== productId);
    await wishlist.save();

    const updated = await Wishlist.findById(wishlist._id).populate('products');
    return sendSuccess(res, 200, 'Product removed from wishlist', updated.products);
  } catch (error) {
    next(error);
  }
};
