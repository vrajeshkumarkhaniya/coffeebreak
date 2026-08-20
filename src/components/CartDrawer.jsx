import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartDrawer({ onOpenCheckout }) {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    discountAmount,
    finalTotal,
    appliedCoupon,
    couponError,
    applyCoupon,
    removeCoupon
  } = useCart();

  const [couponCodeInput, setCouponCodeInput] = useState('');
  const [applying, setApplying] = useState(false);

  if (!isCartOpen) return null;

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    setApplying(true);
    await applyCoupon(couponCodeInput);
    setApplying(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-[#130907]/80 backdrop-blur-sm transition-opacity duration-300"
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#1c0f0d] border-l border-[#c8a27b]/20 shadow-2xl flex flex-col justify-between text-left">
          
          {/* Header */}
          <div className="p-6 border-b border-[#c8a27b]/15 bg-[#130907] flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-[#c8a27b]/10 rounded-xl text-[#c8a27b]">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-[#f7f4ef]">Your Cart</h3>
                <p className="text-xs text-[#e5dfd5]/60">{cartItems.length} unique items selected</p>
              </div>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-full hover:bg-[#c8a27b]/10 text-[#e5dfd5] hover:text-[#c8a27b] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                <div className="p-5 bg-[#c8a27b]/5 rounded-full text-[#c8a27b]/50 border border-[#c8a27b]/10">
                  <ShoppingBag className="h-12 w-12" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-lg font-bold text-[#f7f4ef]">Your Cart is Empty</h4>
                  <p className="text-xs text-[#e5dfd5]/60 max-w-xs">Explore our artisanal coffee menu and treat yourself to something extraordinary.</p>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="bg-[#c8a27b] text-[#130907] font-semibold text-xs px-6 py-2.5 rounded-full shadow-md hover:bg-[#b5835a] transition-all"
                >
                  Browse Coffee Menu
                </button>
              </div>
            ) : (
              cartItems.map((item) => {
                const id = item.productId || item.product?._id;
                return (
                  <div
                    key={id}
                    className="flex items-center justify-between p-3.5 bg-[#130907]/60 border border-[#c8a27b]/10 rounded-2xl space-x-4 hover:border-[#c8a27b]/30 transition-all"
                  >
                    <img
                      src={item.image || '/menu_latte.png'}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-xl border border-[#c8a27b]/10"
                    />

                    <div className="flex-1 space-y-1">
                      <h4 className="font-serif font-bold text-sm text-[#f7f4ef]">{item.name}</h4>
                      <p className="text-xs text-[#c8a27b] font-semibold">${(item.price * item.quantity).toFixed(2)}</p>

                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-2 pt-1">
                        <button
                          onClick={() => updateQuantity(id, item.quantity - 1)}
                          className="p-1 rounded-md bg-[#1c0f0d] border border-[#c8a27b]/20 text-[#e5dfd5] hover:text-[#c8a27b] cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-xs font-bold text-[#f7f4ef] px-2">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(id, item.quantity + 1)}
                          className="p-1 rounded-md bg-[#1c0f0d] border border-[#c8a27b]/20 text-[#e5dfd5] hover:text-[#c8a27b] cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={() => removeFromCart(id)}
                      className="p-2 text-[#e5dfd5]/40 hover:text-red-400 transition-colors cursor-pointer"
                      title="Remove item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer & Checkout Summary */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-[#c8a27b]/15 bg-[#130907] space-y-4">
              
              {/* Coupon Section */}
              <div className="space-y-2">
                {appliedCoupon ? (
                  <div className="flex items-center justify-between p-2.5 bg-[#c8a27b]/10 border border-[#c8a27b]/30 rounded-xl text-xs">
                    <div className="flex items-center space-x-2 text-[#c8a27b] font-semibold">
                      <Tag className="h-4 w-4" />
                      <span>Coupon: {appliedCoupon.code} (-${appliedCoupon.discountAmount.toFixed(2)})</span>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-xs text-[#e5dfd5]/60 hover:text-red-400 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      value={couponCodeInput}
                      onChange={(e) => setCouponCodeInput(e.target.value.toUpperCase())}
                      placeholder="Promo Code (e.g. WELCOME10)"
                      className="flex-1 bg-[#1c0f0d] border border-[#c8a27b]/20 focus:border-[#c8a27b] text-[#f7f4ef] text-xs px-3 py-2 rounded-xl outline-none"
                    />
                    <button
                      type="submit"
                      disabled={applying}
                      className="bg-[#c8a27b]/20 hover:bg-[#c8a27b] text-[#c8a27b] hover:text-[#130907] border border-[#c8a27b]/30 text-xs font-semibold px-4 py-2 rounded-xl transition-all cursor-pointer"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {couponError && (
                  <p className="text-[11px] text-red-400 pl-1">{couponError}</p>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-[#e5dfd5]/80 font-light border-t border-[#c8a27b]/10 pt-3">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#f7f4ef]">${subtotal.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#c8a27b]">
                    <span>Discount</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-bold text-[#c8a27b] pt-2 border-t border-[#c8a27b]/10">
                  <span>Total</span>
                  <span>${finalTotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setIsCartOpen(false);
                  onOpenCheckout();
                }}
                className="w-full bg-[#c8a27b] hover:bg-[#b5835a] text-[#130907] font-bold py-3.5 rounded-2xl shadow-lg transition-all hover:scale-[1.02] cursor-pointer flex items-center justify-center space-x-2 text-sm"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
