import Review from '../models/Review.js';
import Product from '../models/Product.js';
import { sendSuccess, sendError } from '../utils/sendResponse.js';

// @desc Get reviews for product
// @route GET /api/products/:id/reviews
export const getProductReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ product: req.params.id })
      .populate('user', 'fullName')
      .sort({ createdAt: -1 });

    return sendSuccess(res, 200, 'Product reviews fetched', reviews);
  } catch (error) {
    next(error);
  }
};

// @desc Create review for product
// @route POST /api/products/:id/reviews
export const createProductReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;
    const productId = req.params.id;

    const product = await Product.findById(productId);
    if (!product) return sendError(res, 404, 'Product not found');

    const alreadyReviewed = await Review.findOne({
      user: req.user._id,
      product: productId
    });

    if (alreadyReviewed) {
      return sendError(res, 400, 'You have already reviewed this product');
    }

    const review = await Review.create({
      user: req.user._id,
      product: productId,
      rating: Number(rating),
      comment
    });

    // Update product rating and reviewCount
    const allReviews = await Review.find({ product: productId });
    const avgRating = allReviews.reduce((acc, item) => item.rating + acc, 0) / allReviews.length;

    product.rating = Number(avgRating.toFixed(1));
    product.reviewCount = allReviews.length;
    await product.save();

    const populatedReview = await Review.findById(review._id).populate('user', 'fullName');

    return sendSuccess(res, 201, 'Review added successfully', populatedReview);
  } catch (error) {
    next(error);
  }
};

// @desc Delete review
// @route DELETE /api/reviews/:id
export const deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return sendError(res, 404, 'Review not found');

    if (review.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return sendError(res, 403, 'Not authorized to delete this review');
    }

    const productId = review.product;
    await Review.findByIdAndDelete(req.params.id);

    // Recalculate product rating
    const allReviews = await Review.find({ product: productId });
    const product = await Product.findById(productId);
    if (product) {
      if (allReviews.length > 0) {
        const avgRating = allReviews.reduce((acc, item) => item.rating + acc, 0) / allReviews.length;
        product.rating = Number(avgRating.toFixed(1));
        product.reviewCount = allReviews.length;
      } else {
        product.rating = 5.0;
        product.reviewCount = 0;
      }
      await product.save();
    }

    return sendSuccess(res, 200, 'Review deleted successfully');
  } catch (error) {
    next(error);
  }
};
