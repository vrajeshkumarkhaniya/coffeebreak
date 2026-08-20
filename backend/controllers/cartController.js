import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import { sendSuccess, sendError } from '../utils/sendResponse.js';

// @desc Get user cart
// @route GET /api/cart
export const getCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id }).populate('items.product');

    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }

    return sendSuccess(res, 200, 'Cart fetched successfully', cart);
  } catch (error) {
    next(error);
  }
};

// @desc Add item to cart or update quantity
// @route POST /api/cart
export const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;

    const product = await Product.findById(productId);
    if (!product) return sendError(res, 404, 'Product not found');

    if (product.stock < quantity) {
      return sendError(res, 400, `Only ${product.stock} items left in stock`);
    }

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = new Cart({ user: req.user._id, items: [] });
    }

    const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);

    if (itemIndex > -1) {
      const newQty = cart.items[itemIndex].quantity + Number(quantity);
      if (product.stock < newQty) {
        return sendError(res, 400, `Cannot add more. Stock limit of ${product.stock} reached.`);
      }
      cart.items[itemIndex].quantity = newQty;
      cart.items[itemIndex].price = product.price;
    } else {
      cart.items.push({
        product: productId,
        quantity: Number(quantity),
        price: product.price
      });
    }

    await cart.save();
    const updatedCart = await Cart.findById(cart._id).populate('items.product');

    return sendSuccess(res, 200, 'Item added to cart', updatedCart);
  } catch (error) {
    next(error);
  }
};

// @desc Update cart item quantity
// @route PUT /api/cart/:productId
export const updateCartItem = async (req, res, next) => {
  try {
    const { quantity } = req.body;
    const { productId } = req.params;

    if (Number(quantity) <= 0) {
      return removeFromCart(req, res, next);
    }

    const product = await Product.findById(productId);
    if (product && product.stock < Number(quantity)) {
      return sendError(res, 400, `Stock limit of ${product.stock} reached`);
    }

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return sendError(res, 404, 'Cart not found');

    const item = cart.items.find(i => i.product.toString() === productId);
    if (!item) return sendError(res, 404, 'Item not found in cart');

    item.quantity = Number(quantity);
    await cart.save();

    const updatedCart = await Cart.findById(cart._id).populate('items.product');
    return sendSuccess(res, 200, 'Cart item updated', updatedCart);
  } catch (error) {
    next(error);
  }
};

// @desc Remove item from cart
// @route DELETE /api/cart/:productId
export const removeFromCart = async (req, res, next) => {
  try {
    const { productId } = req.params;

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return sendError(res, 404, 'Cart not found');

    cart.items = cart.items.filter(i => i.product.toString() !== productId);
    await cart.save();

    const updatedCart = await Cart.findById(cart._id).populate('items.product');
    return sendSuccess(res, 200, 'Item removed from cart', updatedCart);
  } catch (error) {
    next(error);
  }
};

// @desc Clear entire cart
// @route DELETE /api/cart
export const clearCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (cart) {
      cart.items = [];
      await cart.save();
    }
    return sendSuccess(res, 200, 'Cart cleared');
  } catch (error) {
    next(error);
  }
};
