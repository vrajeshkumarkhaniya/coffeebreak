import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { orderService } from '../services/orderService';
import { Link } from 'react-router-dom';
import {
  Coffee,
  Package,
  User,
  Shield,
  LogOut,
  ArrowRight,
  ShoppingBag,
  Clock,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

export default function Dashboard() {
  const { user, isAdmin, logout } = useAuth();
  const [recentOrdersCount, setRecentOrdersCount] = useState(0);
  const [loadingOrders, setLoadingOrders] = useState(true);

  useEffect(() => {
    const fetchOrderStats = async () => {
      try {
        const res = await orderService.getMyOrders();
        if (res.success && res.data) {
          setRecentOrdersCount(res.data.length);
        }
      } catch (err) {
        // Non-critical background fetch failure
      } finally {
        setLoadingOrders(false);
      }
    };

    fetchOrderStats();
  }, []);

  return (
    <div className="min-h-screen bg-[#130907] text-[#f7f4ef] py-12 px-6 md:px-12 font-sans text-left selection:bg-[#c8a27b] selection:text-[#130907]">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Welcome Header */}
        <div className="bg-[#1c0f0d] border border-[#c8a27b]/20 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 w-96 h-96 bg-[#c8a27b]/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-[#c8a27b] font-semibold">
                <Sparkles className="h-4 w-4" />
                <span>Customer Portal</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#f7f4ef]">
                Welcome back, <span className="text-[#c8a27b]">{user?.fullName?.split(' ')[0] || user?.name || 'Valued Guest'}</span>!
              </h1>
              <p className="text-xs sm:text-sm text-[#e5dfd5]/70 max-w-xl">
                Manage your artisanal coffee orders, track live brewing status, and update your personal preference profile.
              </p>
            </div>

            <div className="flex items-center space-x-3">
              <Link
                to="/"
                className="bg-[#c8a27b] hover:bg-[#b5835a] text-[#130907] font-bold text-xs px-5 py-3 rounded-full transition-all shadow-lg flex items-center space-x-2"
              >
                <Coffee className="h-4 w-4" />
                <span>Order Coffee</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Quick Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-[#1c0f0d] border border-[#c8a27b]/20 p-6 rounded-2xl space-y-2">
            <div className="flex justify-between items-center text-[#c8a27b]">
              <span className="text-xs uppercase font-semibold">Total Orders</span>
              <ShoppingBag className="h-5 w-5" />
            </div>
            <p className="text-3xl font-serif font-bold text-[#f7f4ef]">
              {loadingOrders ? '...' : recentOrdersCount}
            </p>
            <p className="text-[11px] text-[#e5dfd5]/50">Placed artisanal coffee receipts</p>
          </div>

          <div className="bg-[#1c0f0d] border border-[#c8a27b]/20 p-6 rounded-2xl space-y-2">
            <div className="flex justify-between items-center text-[#c8a27b]">
              <span className="text-xs uppercase font-semibold">Account Role</span>
              <Shield className="h-5 w-5" />
            </div>
            <p className="text-3xl font-serif font-bold text-[#f7f4ef] capitalize">
              {user?.role || 'User'}
            </p>
            <p className="text-[11px] text-[#e5dfd5]/50">System access level</p>
          </div>

          <div className="bg-[#1c0f0d] border border-[#c8a27b]/20 p-6 rounded-2xl space-y-2">
            <div className="flex justify-between items-center text-[#c8a27b]">
              <span className="text-xs uppercase font-semibold">Account Status</span>
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
            </div>
            <p className="text-3xl font-serif font-bold text-emerald-400">Active</p>
            <p className="text-[11px] text-[#e5dfd5]/50">Authenticated JWT Session</p>
          </div>
        </div>

        {/* Quick Access Navigation Grid */}
        <div className="space-y-4">
          <h2 className="text-xl font-serif font-bold text-[#f7f4ef]">Quick Actions</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* My Orders Card */}
            <Link
              to="/my-orders"
              className="bg-[#1c0f0d] border border-[#c8a27b]/20 hover:border-[#c8a27b] p-6 rounded-3xl transition-all duration-300 group hover:-translate-y-1 shadow-lg"
            >
              <div className="p-3 bg-[#c8a27b]/10 rounded-2xl w-fit text-[#c8a27b] group-hover:bg-[#c8a27b] group-hover:text-[#130907] transition-all">
                <Package className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-serif font-bold text-[#f7f4ef] mt-4 group-hover:text-[#c8a27b] transition-colors">
                Order History & Tracking
              </h3>
              <p className="text-xs text-[#e5dfd5]/60 mt-1 mb-4">
                View past coffee orders, download receipts, and track live order status.
              </p>
              <span className="inline-flex items-center text-xs font-bold text-[#c8a27b] space-x-1">
                <span>View My Orders</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            {/* Profile Card */}
            <Link
              to="/profile"
              className="bg-[#1c0f0d] border border-[#c8a27b]/20 hover:border-[#c8a27b] p-6 rounded-3xl transition-all duration-300 group hover:-translate-y-1 shadow-lg"
            >
              <div className="p-3 bg-[#c8a27b]/10 rounded-2xl w-fit text-[#c8a27b] group-hover:bg-[#c8a27b] group-hover:text-[#130907] transition-all">
                <User className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-serif font-bold text-[#f7f4ef] mt-4 group-hover:text-[#c8a27b] transition-colors">
                My Profile Settings
              </h3>
              <p className="text-xs text-[#e5dfd5]/60 mt-1 mb-4">
                Update name, email, phone number, or change account password securely.
              </p>
              <span className="inline-flex items-center text-xs font-bold text-[#c8a27b] space-x-1">
                <span>Edit Profile</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            {/* Admin Dashboard Card (If Admin) */}
            {isAdmin && (
              <Link
                to="/admin"
                className="bg-[#1c0f0d] border border-[#c8a27b]/40 hover:border-[#c8a27b] p-6 rounded-3xl transition-all duration-300 group hover:-translate-y-1 shadow-lg bg-gradient-to-br from-[#1c0f0d] to-[#2a1714]"
              >
                <div className="p-3 bg-[#c8a27b]/20 rounded-2xl w-fit text-[#c8a27b] group-hover:bg-[#c8a27b] group-hover:text-[#130907] transition-all">
                  <Shield className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-serif font-bold text-[#c8a27b] mt-4">
                  Admin Control Panel
                </h3>
                <p className="text-xs text-[#e5dfd5]/60 mt-1 mb-4">
                  Access overall sales statistics, update order statuses, manage products & coupons.
                </p>
                <span className="inline-flex items-center text-xs font-bold text-[#c8a27b] space-x-1">
                  <span>Open Admin Panel</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            )}

          </div>
        </div>

        {/* Footer Bar */}
        <div className="pt-6 border-t border-[#c8a27b]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#e5dfd5]/50">
          <span>Logged in as <strong className="text-[#f7f4ef]">{user?.email}</strong></span>
          <button
            onClick={logout}
            className="flex items-center space-x-2 text-red-400 hover:text-red-300 transition-colors cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out of Account</span>
          </button>
        </div>

      </div>
    </div>
  );
}
