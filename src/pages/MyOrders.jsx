import React, { useState, useEffect } from 'react';
import { Package, Clock, CheckCircle, Truck, ShoppingBag, Coffee, ArrowLeft, RefreshCw } from 'lucide-react';
import { orderService } from '../services/orderService';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

export default function MyOrders() {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/');
      return;
    }

    fetchOrders();
  }, [isAuthenticated, navigate]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await orderService.getMyOrders();
      if (res.success) {
        setOrders(res.data || []);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load order history.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusStep = (status) => {
    switch (status) {
      case 'Pending': return 1;
      case 'Confirmed': return 2;
      case 'Preparing': return 3;
      case 'Out for Delivery': return 4;
      case 'Delivered': return 5;
      case 'Cancelled': return 0;
      default: return 1;
    }
  };

  const timelineSteps = [
    { name: 'Pending', icon: Clock },
    { name: 'Confirmed', icon: CheckCircle },
    { name: 'Preparing', icon: Coffee },
    { name: 'Out for Delivery', icon: Truck },
    { name: 'Delivered', icon: Package }
  ];

  return (
    <div className="min-h-screen bg-[#130907] text-[#f7f4ef] py-12 px-6 md:px-12 font-sans text-left">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#c8a27b]/20 pb-6">
          <div className="space-y-1">
            <Link to="/" className="inline-flex items-center space-x-2 text-xs text-[#c8a27b] hover:text-[#f7f4ef] transition-colors mb-2">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Coffee Shop</span>
            </Link>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#f7f4ef]">
              My Order History
            </h1>
            <p className="text-sm text-[#e5dfd5]/70">Track your active artisanal coffee orders and view past receipts.</p>
          </div>

          <button
            onClick={fetchOrders}
            className="self-start sm:self-auto flex items-center space-x-2 bg-[#1c0f0d] border border-[#c8a27b]/20 text-[#c8a27b] hover:bg-[#c8a27b]/10 text-xs px-4 py-2.5 rounded-full transition-all cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Refresh Status</span>
          </button>
        </div>

        {/* Content */}
        {loading ? (
          <div className="py-20 text-center text-[#e5dfd5]/60 animate-pulse">
            Loading your order status...
          </div>
        ) : error ? (
          <div className="p-4 bg-red-950/40 border border-red-500/30 text-red-300 text-sm rounded-xl">
            {error}
          </div>
        ) : orders.length === 0 ? (
          <div className="py-20 text-center space-y-4 bg-[#1c0f0d]/60 border border-[#c8a27b]/10 rounded-3xl p-8">
            <ShoppingBag className="h-12 w-12 text-[#c8a27b]/40 mx-auto" />
            <h3 className="text-xl font-serif font-bold">No Coffee Orders Found</h3>
            <p className="text-xs text-[#e5dfd5]/60 max-w-sm mx-auto">You have not placed any coffee orders yet. Check out our menu to order fresh brew!</p>
            <Link
              to="/"
              className="inline-block bg-[#c8a27b] hover:bg-[#b5835a] text-[#130907] font-bold text-xs px-6 py-3 rounded-full transition-all shadow-md"
            >
              Order Now
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => {
              const currentStep = getStatusStep(order.orderStatus);

              return (
                <div
                  key={order._id}
                  className="bg-[#1c0f0d] border border-[#c8a27b]/20 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden"
                >
                  {/* Order Top Bar */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#c8a27b]/10 pb-4 gap-2 text-xs">
                    <div>
                      <span className="text-[#e5dfd5]/50">Order Number:</span>
                      <span className="font-mono font-bold text-[#c8a27b] ml-2 text-sm">{order.orderNumber}</span>
                    </div>
                    <div className="flex items-center space-x-4 text-[#e5dfd5]/70">
                      <span>{new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                      <span className={`px-3 py-1 rounded-full font-bold uppercase text-[10px] ${
                        order.orderStatus === 'Delivered' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30' :
                        order.orderStatus === 'Cancelled' ? 'bg-red-950 text-red-300 border border-red-500/30' :
                        'bg-[#c8a27b]/20 text-[#c8a27b] border border-[#c8a27b]/30'
                      }`}>
                        {order.orderStatus}
                      </span>
                    </div>
                  </div>

                  {/* Status Timeline Bar */}
                  {order.orderStatus !== 'Cancelled' && (
                    <div className="py-2">
                      <span className="text-xs uppercase tracking-wider text-[#c8a27b] font-semibold block mb-4">
                        Live Tracking Timeline
                      </span>
                      
                      <div className="grid grid-cols-5 gap-2 relative text-center">
                        {timelineSteps.map((step, idx) => {
                          const stepNum = idx + 1;
                          const isCompleted = currentStep >= stepNum;
                          const isCurrent = currentStep === stepNum;
                          const StepIcon = step.icon;

                          return (
                            <div key={step.name} className="flex flex-col items-center space-y-2 z-10">
                              <div className={`p-2.5 rounded-full border transition-all duration-300 ${
                                isCurrent
                                  ? 'bg-[#c8a27b] text-[#130907] border-[#c8a27b] shadow-[0_0_15px_rgba(200,162,123,0.5)] scale-110'
                                  : isCompleted
                                  ? 'bg-[#c8a27b]/20 text-[#c8a27b] border-[#c8a27b]/40'
                                  : 'bg-[#130907] text-[#e5dfd5]/30 border-[#c8a27b]/10'
                              }`}>
                                <StepIcon className="h-4 w-4" />
                              </div>
                              <span className={`text-[10px] sm:text-xs font-medium ${
                                isCompleted ? 'text-[#f7f4ef]' : 'text-[#e5dfd5]/40'
                              }`}>
                                {step.name}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Itemized Products */}
                  <div className="bg-[#130907]/60 border border-[#c8a27b]/10 p-4 rounded-2xl space-y-3">
                    <span className="text-xs uppercase tracking-wider text-[#e5dfd5]/50 font-semibold block">Ordered Items</span>
                    <div className="divide-y divide-[#c8a27b]/10">
                      {order.items.map((item, i) => (
                        <div key={i} className="py-2.5 flex items-center justify-between text-xs sm:text-sm">
                          <div className="flex items-center space-x-3">
                            <img src={item.image || '/menu_latte.png'} alt={item.name} className="w-10 h-10 object-cover rounded-lg border border-[#c8a27b]/10" />
                            <div>
                              <span className="font-semibold text-[#f7f4ef]">{item.name}</span>
                              <span className="block text-[11px] text-[#e5dfd5]/50">Qty: {item.quantity} × ${item.price?.toFixed(2)}</span>
                            </div>
                          </div>
                          <span className="font-bold text-[#c8a27b]">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Summary & Address */}
                  <div className="flex flex-col sm:flex-row justify-between text-xs space-y-4 sm:space-y-0 pt-2 border-t border-[#c8a27b]/10">
                    <div className="space-y-1">
                      <span className="block text-[#e5dfd5]/50 font-medium">Delivery Address:</span>
                      <p className="text-[#f7f4ef] font-medium">{order.customerName} — {order.address}, {order.city} ({order.phone})</p>
                      <span className="block text-[11px] text-[#c8a27b]">Payment: {order.paymentMethod} ({order.paymentStatus})</span>
                    </div>

                    <div className="sm:text-right space-y-1">
                      <div className="text-[#e5dfd5]/70">Subtotal: ${order.totalAmount?.toFixed(2)}</div>
                      {order.discountAmount > 0 && (
                        <div className="text-[#c8a27b]">Discount ({order.coupon}): -${order.discountAmount?.toFixed(2)}</div>
                      )}
                      <div className="text-lg font-bold text-[#c8a27b] pt-1">Total Paid: ${order.finalAmount?.toFixed(2)}</div>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}
