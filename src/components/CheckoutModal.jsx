import React, { useState } from 'react';
import { X, CheckCircle2, Loader2, CreditCard, MapPin, Sparkles, ShoppingBag } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { orderService } from '../services/orderService';
import { useNavigate } from 'react-router-dom';

export default function CheckoutModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const { user } = useAuth();
  const { cartItems, subtotal, discountAmount, finalTotal, appliedCoupon, clearCart } = useCart();
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState(user?.fullName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState('123 Espresso Way');
  const [city, setCity] = useState('Manhattan');
  const [postalCode, setPostalCode] = useState('10001');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [completedOrder, setCompletedOrder] = useState(null);

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    setError('');

    if (!address || !customerName || !email || !phone) {
      setError('Please fill in all required delivery fields.');
      return;
    }

    setLoading(true);

    try {
      const orderPayload = {
        items: cartItems.map(item => ({
          product: item.productId || item.product?._id,
          quantity: item.quantity,
          price: item.price
        })),
        customerName,
        email,
        phone,
        address,
        city,
        postalCode,
        couponCode: appliedCoupon ? appliedCoupon.code : ''
      };

      const res = await orderService.createOrder(orderPayload);
      if (res.success) {
        setCompletedOrder(res.data);
        clearCart();
      } else {
        setError(res.message || 'Failed to place order');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error processing order. Please verify item stock.');
    } finally {
      setLoading(false);
    }
  };

  const handleFinish = () => {
    setCompletedOrder(null);
    onClose();
    navigate('/my-orders');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={() => !completedOrder && onClose()}
        className="absolute inset-0 bg-[#130907]/85 backdrop-blur-md transition-opacity duration-300"
      />

      {/* Modal Container */}
      <div className="relative bg-[#1c0f0d] border border-[#c8a27b]/25 w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col max-h-[90vh] text-left">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#130907]/70 hover:bg-[#c8a27b] text-[#f7f4ef] hover:text-[#130907] transition-all cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {completedOrder ? (
          /* Order Confirmation Screen */
          <div className="p-8 md:p-12 text-center space-y-6 overflow-y-auto">
            <div className="inline-flex p-4 bg-[#c8a27b]/10 rounded-full text-[#c8a27b] animate-bounce">
              <CheckCircle2 className="h-16 w-16" />
            </div>

            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest text-[#c8a27b] font-semibold">Order Confirmed</span>
              <h3 className="text-3xl font-serif font-bold text-[#f7f4ef]">
                Thank You For Your Order!
              </h3>
              <p className="text-sm text-[#e5dfd5]/80 max-w-md mx-auto">
                Your artisanal coffee is being prepared by our baristas. You will pay upon delivery or counter pickup.
              </p>
            </div>

            {/* Receipt Summary Box */}
            <div className="bg-[#130907] border border-[#c8a27b]/15 p-5 rounded-2xl max-w-md mx-auto text-xs space-y-2.5 font-mono text-[#e5dfd5]/75">
              <div className="flex justify-between border-b border-[#c8a27b]/10 pb-2">
                <span>Order Number:</span>
                <span className="text-[#c8a27b] font-bold font-sans">{completedOrder.orderNumber}</span>
              </div>
              <div className="flex justify-between">
                <span>Customer:</span>
                <span className="text-[#f7f4ef] font-sans font-medium">{completedOrder.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Address:</span>
                <span className="text-[#f7f4ef] font-sans font-medium">{completedOrder.address}, {completedOrder.city}</span>
              </div>
              <div className="flex justify-between">
                <span>Payment Method:</span>
                <span className="text-[#f7f4ef] font-sans font-medium">{completedOrder.paymentMethod}</span>
              </div>
              <div className="border-t border-[#c8a27b]/20 pt-2 flex justify-between font-sans text-sm font-bold text-[#c8a27b]">
                <span>Total Amount:</span>
                <span>${completedOrder.finalAmount.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleFinish}
              className="bg-[#c8a27b] hover:bg-[#b5835a] text-[#130907] px-8 py-3.5 rounded-full font-bold transition-all shadow-lg hover:scale-105 cursor-pointer text-sm"
            >
              Track Order Status
            </button>
          </div>
        ) : (
          /* Checkout Form */
          <form onSubmit={handleSubmitOrder} className="flex flex-col h-full overflow-y-auto">
            
            {/* Header */}
            <div className="p-6 border-b border-[#c8a27b]/15 bg-[#130907] flex items-center space-x-3">
              <div className="p-2 bg-[#c8a27b]/10 rounded-xl text-[#c8a27b]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-[#f7f4ef]">Checkout & Delivery</h3>
                <p className="text-xs text-[#e5dfd5]/60">Enter your details to confirm your coffee order</p>
              </div>
            </div>

            {/* Error banner */}
            {error && (
              <div className="mx-6 mt-4 p-3 bg-red-950/40 border border-red-500/30 text-red-300 text-xs rounded-xl">
                {error}
              </div>
            )}

            <div className="p-6 md:p-8 space-y-6 flex-1">
              
              {/* Customer Info Grid */}
              <div className="space-y-4">
                <h4 className="text-xs uppercase tracking-wider text-[#c8a27b] font-semibold">1. Delivery Address</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs text-[#e5dfd5]/70">Full Name</label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      required
                      className="w-full bg-[#130907] border border-[#c8a27b]/20 focus:border-[#c8a27b] text-[#f7f4ef] text-sm px-3.5 py-2.5 rounded-xl outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-[#e5dfd5]/70">Phone Number</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="w-full bg-[#130907] border border-[#c8a27b]/20 focus:border-[#c8a27b] text-[#f7f4ef] text-sm px-3.5 py-2.5 rounded-xl outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-[#e5dfd5]/70">Street Address</label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                    placeholder="123 Espresso Way"
                    className="w-full bg-[#130907] border border-[#c8a27b]/20 focus:border-[#c8a27b] text-[#f7f4ef] text-sm px-3.5 py-2.5 rounded-xl outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs text-[#e5dfd5]/70">City</label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      required
                      className="w-full bg-[#130907] border border-[#c8a27b]/20 focus:border-[#c8a27b] text-[#f7f4ef] text-sm px-3.5 py-2.5 rounded-xl outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-[#e5dfd5]/70">Postal Code</label>
                    <input
                      type="text"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      required
                      className="w-full bg-[#130907] border border-[#c8a27b]/20 focus:border-[#c8a27b] text-[#f7f4ef] text-sm px-3.5 py-2.5 rounded-xl outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="space-y-3 border-t border-[#c8a27b]/10 pt-4">
                <h4 className="text-xs uppercase tracking-wider text-[#c8a27b] font-semibold">2. Payment Method</h4>
                <div className="p-4 bg-[#130907] border border-[#c8a27b]/30 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 bg-[#c8a27b]/10 rounded-xl text-[#c8a27b]">
                      <CreditCard className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block text-sm font-semibold text-[#f7f4ef]">Cash on Delivery / Pay at Counter</span>
                      <span className="block text-xs text-[#e5dfd5]/60">Pay safely when receiving your coffee order</span>
                    </div>
                  </div>
                  <div className="h-4 w-4 rounded-full bg-[#c8a27b]" />
                </div>
              </div>

              {/* Order Items Preview */}
              <div className="space-y-2 border-t border-[#c8a27b]/10 pt-4">
                <h4 className="text-xs uppercase tracking-wider text-[#c8a27b] font-semibold">3. Order Summary</h4>
                <div className="space-y-1.5 max-h-36 overflow-y-auto">
                  {cartItems.map(item => (
                    <div key={item.productId || item.product?._id} className="flex justify-between text-xs text-[#e5dfd5]/80">
                      <span>{item.quantity}x {item.name}</span>
                      <span className="font-semibold text-[#f7f4ef]">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Footer Total & Place Order */}
            <div className="p-6 border-t border-[#c8a27b]/15 bg-[#130907] flex items-center justify-between">
              <div>
                <span className="block text-xs text-[#e5dfd5]/60">Total Due</span>
                <span className="text-2xl font-bold text-[#c8a27b]">${finalTotal.toFixed(2)}</span>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="bg-[#c8a27b] hover:bg-[#b5835a] disabled:bg-[#c8a27b]/50 text-[#130907] font-bold px-8 py-3.5 rounded-full shadow-lg transition-all hover:scale-105 cursor-pointer flex items-center space-x-2 text-sm"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Processing Order...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    <span>Place Order</span>
                  </>
                )}
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
}
