import api from './api';

export const adminService = {
  getStats: async () => {
    const res = await api.get('/admin/stats');
    return res.data;
  },

  getAllOrders: async () => {
    const res = await api.get('/orders');
    return res.data;
  },

  updateOrderStatus: async (orderId, orderStatus, paymentStatus) => {
    const res = await api.put(`/orders/${orderId}/status`, { orderStatus, paymentStatus });
    return res.data;
  },

  createProduct: async (productData) => {
    const res = await api.post('/products', productData);
    return res.data;
  },

  updateProduct: async (productId, productData) => {
    const res = await api.put(`/products/${productId}`, productData);
    return res.data;
  },

  deleteProduct: async (productId) => {
    const res = await api.delete(`/products/${productId}`);
    return res.data;
  },

  getCategories: async () => {
    const res = await api.get('/categories');
    return res.data;
  },

  createCategory: async (categoryData) => {
    const res = await api.post('/categories', categoryData);
    return res.data;
  },

  getCoupons: async () => {
    const res = await api.get('/coupons');
    return res.data;
  },

  createCoupon: async (couponData) => {
    const res = await api.post('/coupons', couponData);
    return res.data;
  },

  deleteCoupon: async (couponId) => {
    const res = await api.delete(`/coupons/${couponId}`);
    return res.data;
  },

  getContactMessages: async () => {
    const res = await api.get('/contact');
    return res.data;
  },

  updateContactStatus: async (id, status) => {
    const res = await api.put(`/contact/${id}/status`, { status });
    return res.data;
  }
};
