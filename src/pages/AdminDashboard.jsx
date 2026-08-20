import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { adminService } from '../services/adminService';
import { useNavigate, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Coffee,
  ShoppingBag,
  Ticket,
  Mail,
  AlertTriangle,
  Plus,
  Trash2,
  Edit,
  ArrowLeft,
  CheckCircle,
  Clock,
  DollarSign,
  Users
} from 'lucide-react';

export default function AdminDashboard() {
  const { user, isAdmin, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [coupons, setCoupons] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  // New product form modal state
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [newProductName, setNewProductName] = useState('');
  const [newProductCategory, setNewProductCategory] = useState('Hot Coffee');
  const [newProductPrice, setNewProductPrice] = useState('5.50');
  const [newProductStock, setNewProductStock] = useState('20');
  const [newProductDesc, setNewProductDesc] = useState('');
  const [newProductImage, setNewProductImage] = useState('/menu_latte.png');

  // Coupon form modal state
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponValue, setNewCouponValue] = useState('15');

  useEffect(() => {
    if (!isAuthenticated || !isAdmin) {
      navigate('/');
      return;
    }

    loadDashboardData();
  }, [isAuthenticated, isAdmin, navigate]);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const statsRes = await adminService.getStats();
      if (statsRes.success) setStats(statsRes.data);

      const ordersRes = await adminService.getAllOrders();
      if (ordersRes.success) setOrders(ordersRes.data || []);

      const couponsRes = await adminService.getCoupons();
      if (couponsRes.success) setCoupons(couponsRes.data || []);

      const messagesRes = await adminService.getContactMessages();
      if (messagesRes.success) setMessages(messagesRes.data || []);
    } catch (err) {
      console.error('Error loading admin dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    try {
      const res = await adminService.createProduct({
        name: newProductName,
        category: newProductCategory,
        price: Number(newProductPrice),
        stock: Number(newProductStock),
        description: newProductDesc || 'Handcrafted coffee specialty brewed to perfection.',
        image: newProductImage
      });

      if (res.success) {
        setIsAddProductOpen(false);
        setNewProductName('');
        loadDashboardData();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Error creating product');
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      const res = await adminService.updateOrderStatus(orderId, newStatus);
      if (res.success) {
        setOrders(prev => prev.map(o => o._id === orderId ? { ...o, orderStatus: newStatus } : o));
      }
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const handleCreateCoupon = async (e) => {
    e.preventDefault();
    if (!newCouponCode) return;
    try {
      const res = await adminService.createCoupon({
        code: newCouponCode,
        discountType: 'percentage',
        discountValue: Number(newCouponValue),
        minimumOrderAmount: 10,
        expiryDate: new Date('2028-12-31')
      });
      if (res.success) {
        setCoupons(prev => [res.data, ...prev]);
        setNewCouponCode('');
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Error creating coupon');
    }
  };

  const handleDeleteCoupon = async (id) => {
    if (!window.confirm('Delete this coupon?')) return;
    try {
      await adminService.deleteCoupon(id);
      setCoupons(prev => prev.filter(c => c._id !== id));
    } catch (e) {
      alert('Delete failed');
    }
  };

  return (
    <div className="min-h-screen bg-[#130907] text-[#f7f4ef] py-10 px-6 md:px-12 font-sans text-left">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Admin Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#c8a27b]/20 pb-6">
          <div>
            <Link to="/" className="inline-flex items-center space-x-2 text-xs text-[#c8a27b] hover:text-[#f7f4ef] mb-2">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Public Store</span>
            </Link>
            <h1 className="text-3xl font-serif font-bold text-[#f7f4ef] flex items-center gap-3">
              <span>Coffee Break Admin Dashboard</span>
              <span className="text-xs bg-[#c8a27b] text-[#130907] font-sans font-bold px-3 py-1 rounded-full uppercase">
                Admin Mode
              </span>
            </h1>
          </div>

          {/* Navigation Tabs */}
          <div className="flex flex-wrap bg-[#1c0f0d] p-1.5 rounded-2xl border border-[#c8a27b]/20">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex items-center space-x-2 px-4 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                activeTab === 'overview' ? 'bg-[#c8a27b] text-[#130907]' : 'text-[#e5dfd5]/70 hover:text-[#c8a27b]'
              }`}
            >
              <LayoutDashboard className="h-4 w-4" />
              <span>Overview</span>
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`flex items-center space-x-2 px-4 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                activeTab === 'orders' ? 'bg-[#c8a27b] text-[#130907]' : 'text-[#e5dfd5]/70 hover:text-[#c8a27b]'
              }`}
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Orders ({orders.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('coupons')}
              className={`flex items-center space-x-2 px-4 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                activeTab === 'coupons' ? 'bg-[#c8a27b] text-[#130907]' : 'text-[#e5dfd5]/70 hover:text-[#c8a27b]'
              }`}
            >
              <Ticket className="h-4 w-4" />
              <span>Coupons</span>
            </button>
            <button
              onClick={() => setActiveTab('messages')}
              className={`flex items-center space-x-2 px-4 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                activeTab === 'messages' ? 'bg-[#c8a27b] text-[#130907]' : 'text-[#e5dfd5]/70 hover:text-[#c8a27b]'
              }`}
            >
              <Mail className="h-4 w-4" />
              <span>Inquiries ({messages.length})</span>
            </button>
          </div>
        </div>

        {/* Dashboard Statistics Cards */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-[#1c0f0d] border border-[#c8a27b]/20 p-5 rounded-2xl space-y-2">
              <div className="flex justify-between items-center text-[#c8a27b]">
                <span className="text-xs uppercase font-semibold">Total Revenue</span>
                <DollarSign className="h-5 w-5" />
              </div>
              <p className="text-2xl font-bold text-[#f7f4ef]">${stats.totalRevenue?.toFixed(2)}</p>
            </div>

            <div className="bg-[#1c0f0d] border border-[#c8a27b]/20 p-5 rounded-2xl space-y-2">
              <div className="flex justify-between items-center text-[#c8a27b]">
                <span className="text-xs uppercase font-semibold">Total Orders</span>
                <ShoppingBag className="h-5 w-5" />
              </div>
              <p className="text-2xl font-bold text-[#f7f4ef]">{stats.totalOrders}</p>
            </div>

            <div className="bg-[#1c0f0d] border border-[#c8a27b]/20 p-5 rounded-2xl space-y-2">
              <div className="flex justify-between items-center text-[#c8a27b]">
                <span className="text-xs uppercase font-semibold">Pending Orders</span>
                <Clock className="h-5 w-5" />
              </div>
              <p className="text-2xl font-bold text-amber-400">{stats.pendingOrders}</p>
            </div>

            <div className="bg-[#1c0f0d] border border-[#c8a27b]/20 p-5 rounded-2xl space-y-2">
              <div className="flex justify-between items-center text-[#c8a27b]">
                <span className="text-xs uppercase font-semibold">Registered Users</span>
                <Users className="h-5 w-5" />
              </div>
              <p className="text-2xl font-bold text-[#f7f4ef]">{stats.totalUsers}</p>
            </div>
          </div>
        )}

        {/* Tab 1: Overview & Low Stock Alert */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            
            {/* Low stock notice */}
            {stats?.lowStockProducts?.length > 0 && (
              <div className="bg-amber-950/40 border border-amber-500/30 p-5 rounded-2xl space-y-3">
                <div className="flex items-center space-x-2 text-amber-400 font-semibold text-sm">
                  <AlertTriangle className="h-5 w-5" />
                  <span>Low Stock Inventory Warning ({stats.lowStockProducts.length} items low)</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  {stats.lowStockProducts.map(p => (
                    <div key={p._id} className="bg-[#130907] p-3 rounded-xl border border-amber-500/20 flex justify-between">
                      <span className="font-semibold">{p.name}</span>
                      <span className="text-amber-400 font-bold">Only {p.stock} left</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Bar */}
            <div className="flex justify-between items-center pt-2">
              <h2 className="text-xl font-serif font-bold text-[#f7f4ef]">Product Management</h2>
              <button
                onClick={() => setIsAddProductOpen(true)}
                className="bg-[#c8a27b] hover:bg-[#b5835a] text-[#130907] font-bold text-xs px-5 py-2.5 rounded-full transition-all flex items-center space-x-1.5 cursor-pointer shadow-md"
              >
                <Plus className="h-4 w-4" />
                <span>Add New Coffee Product</span>
              </button>
            </div>

            {/* Quick Product Add Modal */}
            {isAddProductOpen && (
              <div className="bg-[#1c0f0d] border border-[#c8a27b]/30 p-6 rounded-3xl space-y-4 max-w-xl mx-auto shadow-2xl text-left">
                <div className="flex justify-between items-center border-b border-[#c8a27b]/10 pb-3">
                  <h3 className="font-serif font-bold text-lg text-[#c8a27b]">Add New Product to Database</h3>
                  <button onClick={() => setIsAddProductOpen(false)} className="text-[#e5dfd5]"><X className="h-5 w-5" /></button>
                </div>
                <form onSubmit={handleCreateProduct} className="space-y-3 text-xs">
                  <div>
                    <label className="block text-[#e5dfd5]/70 mb-1">Product Name</label>
                    <input type="text" value={newProductName} onChange={e => setNewProductName(e.target.value)} required className="w-full bg-[#130907] border border-[#c8a27b]/20 p-2.5 rounded-xl text-[#f7f4ef]" placeholder="Hazelnut Mocha Special" />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[#e5dfd5]/70 mb-1">Category</label>
                      <select value={newProductCategory} onChange={e => setNewProductCategory(e.target.value)} className="w-full bg-[#130907] border border-[#c8a27b]/20 p-2.5 rounded-xl text-[#f7f4ef]">
                        <option value="Hot Coffee">Hot Coffee</option>
                        <option value="Cold Coffee">Cold Coffee</option>
                        <option value="Specialty">Specialty</option>
                        <option value="Tea">Tea</option>
                        <option value="Desserts">Desserts</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[#e5dfd5]/70 mb-1">Price ($)</label>
                      <input type="number" step="0.10" value={newProductPrice} onChange={e => setNewProductPrice(e.target.value)} required className="w-full bg-[#130907] border border-[#c8a27b]/20 p-2.5 rounded-xl text-[#f7f4ef]" />
                    </div>
                    <div>
                      <label className="block text-[#e5dfd5]/70 mb-1">Initial Stock</label>
                      <input type="number" value={newProductStock} onChange={e => setNewProductStock(e.target.value)} required className="w-full bg-[#130907] border border-[#c8a27b]/20 p-2.5 rounded-xl text-[#f7f4ef]" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[#e5dfd5]/70 mb-1">Description</label>
                    <textarea value={newProductDesc} onChange={e => setNewProductDesc(e.target.value)} className="w-full bg-[#130907] border border-[#c8a27b]/20 p-2.5 rounded-xl text-[#f7f4ef]" rows="2" placeholder="Delicious coffee brew description..."></textarea>
                  </div>
                  <button type="submit" className="w-full bg-[#c8a27b] text-[#130907] font-bold py-3 rounded-xl">Save Product to MongoDB</button>
                </form>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Orders List */}
        {activeTab === 'orders' && (
          <div className="bg-[#1c0f0d] border border-[#c8a27b]/20 rounded-3xl p-6 space-y-4">
            <h2 className="text-xl font-serif font-bold text-[#f7f4ef] border-b border-[#c8a27b]/10 pb-4">
              All Orders Management
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-[#e5dfd5]/80">
                <thead className="bg-[#130907] text-[#c8a27b] uppercase font-semibold border-b border-[#c8a27b]/15">
                  <tr>
                    <th className="p-3">Order #</th>
                    <th className="p-3">Customer</th>
                    <th className="p-3">Total</th>
                    <th className="p-3">Payment</th>
                    <th className="p-3">Order Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#c8a27b]/10">
                  {orders.map(o => (
                    <tr key={o._id} className="hover:bg-[#130907]/40">
                      <td className="p-3 font-mono font-bold text-[#c8a27b]">{o.orderNumber}</td>
                      <td className="p-3">
                        <div className="font-semibold text-[#f7f4ef]">{o.customerName}</div>
                        <div className="text-[11px] text-[#e5dfd5]/50">{o.phone}</div>
                      </td>
                      <td className="p-3 font-bold text-[#f7f4ef]">${o.finalAmount?.toFixed(2)}</td>
                      <td className="p-3"><span className="bg-[#c8a27b]/10 text-[#c8a27b] px-2.5 py-1 rounded-full text-[10px]">{o.paymentStatus}</span></td>
                      <td className="p-3">
                        <select
                          value={o.orderStatus}
                          onChange={(e) => handleUpdateOrderStatus(o._id, e.target.value)}
                          className="bg-[#130907] border border-[#c8a27b]/30 text-[#f7f4ef] p-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Preparing">Preparing</option>
                          <option value="Out for Delivery">Out for Delivery</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Coupons */}
        {activeTab === 'coupons' && (
          <div className="bg-[#1c0f0d] border border-[#c8a27b]/20 rounded-3xl p-6 space-y-6">
            <h2 className="text-xl font-serif font-bold text-[#f7f4ef] border-b border-[#c8a27b]/10 pb-4">
              Discount Coupons
            </h2>

            <form onSubmit={handleCreateCoupon} className="flex gap-3 max-w-md">
              <input
                type="text"
                value={newCouponCode}
                onChange={e => setNewCouponCode(e.target.value.toUpperCase())}
                placeholder="PROMO CODE (e.g. COFFEE20)"
                required
                className="bg-[#130907] border border-[#c8a27b]/30 text-xs text-[#f7f4ef] px-4 py-2.5 rounded-xl flex-1 uppercase"
              />
              <input
                type="number"
                value={newCouponValue}
                onChange={e => setNewCouponValue(e.target.value)}
                placeholder="% Discount"
                required
                className="bg-[#130907] border border-[#c8a27b]/30 text-xs text-[#f7f4ef] px-3 py-2.5 rounded-xl w-24"
              />
              <button type="submit" className="bg-[#c8a27b] text-[#130907] font-bold text-xs px-5 py-2.5 rounded-xl">Create</button>
            </form>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {coupons.map(c => (
                <div key={c._id} className="bg-[#130907] border border-[#c8a27b]/20 p-4 rounded-2xl flex justify-between items-center">
                  <div>
                    <span className="font-mono font-bold text-[#c8a27b] block">{c.code}</span>
                    <span className="text-xs text-[#e5dfd5]/60">{c.discountValue}% OFF (Min order ${c.minimumOrderAmount})</span>
                  </div>
                  <button onClick={() => handleDeleteCoupon(c._id)} className="text-red-400 hover:text-red-300 p-2"><Trash2 className="h-4 w-4" /></button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Messages */}
        {activeTab === 'messages' && (
          <div className="bg-[#1c0f0d] border border-[#c8a27b]/20 rounded-3xl p-6 space-y-4">
            <h2 className="text-xl font-serif font-bold text-[#f7f4ef] border-b border-[#c8a27b]/10 pb-4">
              Customer Contact Messages
            </h2>

            <div className="space-y-3">
              {messages.length === 0 ? (
                <p className="text-xs text-[#e5dfd5]/50">No customer messages received yet.</p>
              ) : (
                messages.map(m => (
                  <div key={m._id} className="bg-[#130907] border border-[#c8a27b]/10 p-4 rounded-2xl space-y-2 text-xs">
                    <div className="flex justify-between items-center text-[#c8a27b] font-semibold">
                      <span>{m.name} ({m.email})</span>
                      <span className="text-[11px] text-[#e5dfd5]/50">{new Date(m.createdAt).toLocaleDateString()}</span>
                    </div>
                    <p className="text-[#f7f4ef] font-medium">{m.subject}</p>
                    <p className="text-[#e5dfd5]/75 font-light">{m.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
