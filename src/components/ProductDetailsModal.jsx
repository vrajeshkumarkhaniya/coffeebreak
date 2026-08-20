import React, { useState, useEffect } from 'react';
import { X, Star, ShoppingBag, Flame, Droplets, Heart, Send } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { productService } from '../services/productService';

export default function ProductDetailsModal({ isOpen, onClose, product }) {
  if (!isOpen || !product) return null;

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { isAuthenticated } = useAuth();

  const [reviews, setReviews] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(false);

  // New review form
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewMsg, setReviewMsg] = useState('');

  const productId = product._id || product.id;
  const isFav = isInWishlist(productId);

  useEffect(() => {
    const fetchReviews = async () => {
      setLoadingReviews(true);
      try {
        const res = await productService.getProductReviews(productId);
        if (res.success) {
          setReviews(res.data || []);
        }
      } catch (err) {
        console.error('Failed to load product reviews:', err);
      } finally {
        setLoadingReviews(false);
      }
    };

    fetchReviews();
  }, [productId]);

  const handleAddReview = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setReviewSubmitting(true);
    setReviewMsg('');
    try {
      const res = await productService.createProductReview(productId, {
        rating: newRating,
        comment: newComment
      });

      if (res.success) {
        setReviews(prev => [res.data, ...prev]);
        setNewComment('');
        setReviewMsg('Thank you! Your review has been published.');
      }
    } catch (err) {
      setReviewMsg(err.response?.data?.message || 'Error submitting review.');
    } finally {
      setReviewSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-[#130907]/85 backdrop-blur-md transition-opacity duration-300"
      />

      {/* Modal */}
      <div className="relative bg-[#1c0f0d] border border-[#c8a27b]/25 w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row max-h-[90vh] text-left">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#130907]/70 hover:bg-[#c8a27b] text-[#f7f4ef] hover:text-[#130907] transition-all cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left Image & Quick Specs */}
        <div className="md:w-5/12 bg-[#130907] relative flex flex-col items-center justify-center p-8 border-b md:border-b-0 md:border-r border-[#c8a27b]/15 shrink-0">
          <div className="relative aspect-square w-full max-w-[240px] overflow-hidden rounded-2xl border border-[#c8a27b]/20 mb-6">
            <img
              src={product.image || '/menu_latte.png'}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            
            <button
              onClick={() => toggleWishlist(product)}
              className="absolute top-3 right-3 p-2.5 rounded-full bg-[#130907]/80 text-[#f7f4ef] hover:text-[#c8a27b] border border-[#c8a27b]/20 transition-all"
            >
              <Heart className={`h-4 w-4 ${isFav ? 'fill-[#c8a27b] text-[#c8a27b]' : ''}`} />
            </button>
          </div>

          <div className="w-full space-y-3">
            <div className="flex justify-between items-center text-xs text-[#e5dfd5]/80 bg-[#1c0f0d] p-3 rounded-xl border border-[#c8a27b]/10">
              <span className="flex items-center space-x-1.5"><Flame className="h-4 w-4 text-[#c8a27b]" /><span>Calories</span></span>
              <span className="font-semibold text-[#f7f4ef]">{product.calories || 140} kcal</span>
            </div>
            <div className="flex justify-between items-center text-xs text-[#e5dfd5]/80 bg-[#1c0f0d] p-3 rounded-xl border border-[#c8a27b]/10">
              <span className="flex items-center space-x-1.5"><Droplets className="h-4 w-4 text-[#c8a27b]" /><span>Servings</span></span>
              <span className="font-semibold text-[#f7f4ef]">{product.size || '12 oz'}</span>
            </div>
            <div className="flex justify-between items-center text-xs text-[#e5dfd5]/80 bg-[#1c0f0d] p-3 rounded-xl border border-[#c8a27b]/10">
              <span>Stock Status</span>
              <span className={`font-semibold px-2 py-0.5 rounded-full text-[10px] ${
                product.stock > 5 ? 'bg-emerald-950 text-emerald-300' : 'bg-amber-950 text-amber-300'
              }`}>
                {product.stock > 0 ? `${product.stock} Available` : 'Out of Stock'}
              </span>
            </div>
          </div>
        </div>

        {/* Right Details & Reviews */}
        <div className="md:w-7/12 p-6 md:p-8 overflow-y-auto space-y-6 flex flex-col justify-between">
          
          <div className="space-y-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#c8a27b] font-semibold">{product.category || 'Coffee'}</span>
              <h3 className="text-3xl font-serif font-bold text-[#f7f4ef] mt-1">{product.name}</h3>
              <div className="flex items-center space-x-2 mt-2">
                <div className="flex items-center text-amber-400">
                  <Star className="h-4 w-4 fill-amber-400" />
                  <span className="text-sm font-bold ml-1">{product.rating || 5.0}</span>
                </div>
                <span className="text-xs text-[#e5dfd5]/50">• {reviews.length} Customer Reviews</span>
              </div>
            </div>

            <p className="text-sm text-[#e5dfd5]/85 font-light leading-relaxed">
              {product.description}
            </p>

            {/* Ingredients */}
            <div className="space-y-1.5">
              <h4 className="text-xs uppercase tracking-wider text-[#c8a27b] font-semibold">Ingredients</h4>
              <div className="flex flex-wrap gap-1.5">
                {(product.ingredients || ['Espresso', 'Filtered Water', 'Organic Milk']).map((ing, idx) => (
                  <span key={idx} className="text-xs bg-[#130907] border border-[#c8a27b]/20 px-3 py-1 rounded-full text-[#e5dfd5]/80">
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* Reviews List */}
            <div className="space-y-3 border-t border-[#c8a27b]/10 pt-4">
              <h4 className="text-xs uppercase tracking-wider text-[#c8a27b] font-semibold">Customer Reviews</h4>
              
              {loadingReviews ? (
                <p className="text-xs text-[#e5dfd5]/50">Loading reviews...</p>
              ) : reviews.length === 0 ? (
                <p className="text-xs text-[#e5dfd5]/50 font-light italic">No reviews yet. Be the first to review!</p>
              ) : (
                <div className="space-y-2.5 max-h-36 overflow-y-auto pr-1">
                  {reviews.map((rev) => (
                    <div key={rev._id} className="p-3 bg-[#130907]/60 border border-[#c8a27b]/10 rounded-xl space-y-1 text-xs">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-[#f7f4ef]">{rev.user?.fullName || 'Coffee Lover'}</span>
                        <div className="flex text-amber-400">
                          {[...Array(rev.rating)].map((_, i) => (
                            <Star key={i} className="h-3 w-3 fill-amber-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-[#e5dfd5]/75 font-light">{rev.comment}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Add Review Form */}
              {isAuthenticated ? (
                <form onSubmit={handleAddReview} className="space-y-2 pt-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-[#e5dfd5]/70">Your Rating:</span>
                    <select
                      value={newRating}
                      onChange={(e) => setNewRating(Number(e.target.value))}
                      className="bg-[#130907] border border-[#c8a27b]/20 text-[#c8a27b] text-xs px-2 py-1 rounded-lg"
                    >
                      <option value={5}>5 Stars ⭐⭐⭐⭐⭐</option>
                      <option value={4}>4 Stars ⭐⭐⭐⭐</option>
                      <option value={3}>3 Stars ⭐⭐⭐</option>
                      <option value={2}>2 Stars ⭐⭐</option>
                      <option value={1}>1 Star ⭐</option>
                    </select>
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Write a short review..."
                      required
                      className="flex-1 bg-[#130907] border border-[#c8a27b]/20 text-xs px-3 py-2 rounded-xl text-[#f7f4ef] outline-none"
                    />
                    <button
                      type="submit"
                      disabled={reviewSubmitting}
                      className="bg-[#c8a27b] hover:bg-[#b5835a] text-[#130907] text-xs font-semibold px-4 rounded-xl transition-all flex items-center space-x-1 cursor-pointer"
                    >
                      <Send className="h-3 w-3" />
                      <span>Post</span>
                    </button>
                  </div>
                  {reviewMsg && <p className="text-[11px] text-[#c8a27b]">{reviewMsg}</p>}
                </form>
              ) : (
                <p className="text-[11px] text-[#e5dfd5]/50 pt-1">Sign in to leave a review.</p>
              )}
            </div>

          </div>

          {/* Footer Action */}
          <div className="border-t border-[#c8a27b]/15 pt-4 flex items-center justify-between mt-4">
            <div>
              <span className="block text-xs text-[#e5dfd5]/50">Price</span>
              <span className="text-2xl font-bold text-[#c8a27b]">${product.price?.toFixed(2)}</span>
            </div>

            <button
              onClick={() => {
                addToCart(product, 1);
                onClose();
              }}
              disabled={product.stock <= 0}
              className="bg-[#c8a27b] hover:bg-[#b5835a] disabled:bg-[#c8a27b]/40 text-[#130907] font-bold px-8 py-3.5 rounded-full shadow-lg transition-all hover:scale-105 cursor-pointer flex items-center space-x-2 text-sm"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>{product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
