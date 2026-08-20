import React from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

export default function WishlistDrawer() {
  const { wishlistItems, isWishlistOpen, setIsWishlistOpen, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (!isWishlistOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsWishlistOpen(false)}
        className="absolute inset-0 bg-[#130907]/80 backdrop-blur-sm transition-opacity duration-300"
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#1c0f0d] border-l border-[#c8a27b]/20 shadow-2xl flex flex-col justify-between text-left">
          
          {/* Header */}
          <div className="p-6 border-b border-[#c8a27b]/15 bg-[#130907] flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-[#c8a27b]/10 rounded-xl text-[#c8a27b]">
                <Heart className="h-5 w-5 fill-[#c8a27b]" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-[#f7f4ef]">Your Favorites</h3>
                <p className="text-xs text-[#e5dfd5]/60">{wishlistItems.length} items saved</p>
              </div>
            </div>
            <button
              onClick={() => setIsWishlistOpen(false)}
              className="p-2 rounded-full hover:bg-[#c8a27b]/10 text-[#e5dfd5] hover:text-[#c8a27b] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Wishlist Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {wishlistItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                <div className="p-5 bg-[#c8a27b]/5 rounded-full text-[#c8a27b]/40 border border-[#c8a27b]/10">
                  <Heart className="h-12 w-12" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-lg font-bold text-[#f7f4ef]">No Favorites Saved</h4>
                  <p className="text-xs text-[#e5dfd5]/60 max-w-xs">Tap the heart icon on any coffee product card to save it here for quick ordering.</p>
                </div>
              </div>
            ) : (
              wishlistItems.map((item) => {
                const id = item._id || item.id || item;
                const name = item.name || 'Coffee Brew';
                const price = item.price || 5.50;
                const image = item.image || '/menu_latte.png';

                return (
                  <div
                    key={id}
                    className="flex items-center justify-between p-3.5 bg-[#130907]/60 border border-[#c8a27b]/10 rounded-2xl space-x-4 hover:border-[#c8a27b]/30 transition-all"
                  >
                    <img
                      src={image}
                      alt={name}
                      className="w-16 h-16 object-cover rounded-xl border border-[#c8a27b]/10"
                    />

                    <div className="flex-1 space-y-1">
                      <h4 className="font-serif font-bold text-sm text-[#f7f4ef]">{name}</h4>
                      <p className="text-xs text-[#c8a27b] font-semibold">${Number(price).toFixed(2)}</p>

                      <button
                        onClick={() => {
                          addToCart(item, 1);
                        }}
                        className="flex items-center space-x-1.5 text-xs text-[#c8a27b] hover:text-[#f7f4ef] bg-[#c8a27b]/10 hover:bg-[#c8a27b]/20 px-3 py-1.5 rounded-lg border border-[#c8a27b]/20 transition-all mt-1 cursor-pointer"
                      >
                        <ShoppingBag className="h-3 w-3" />
                        <span>Add to Cart</span>
                      </button>
                    </div>

                    <button
                      onClick={() => toggleWishlist(item)}
                      className="p-2 text-[#e5dfd5]/40 hover:text-red-400 transition-colors cursor-pointer"
                      title="Remove from favorites"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                );
              })
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
