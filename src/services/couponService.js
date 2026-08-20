import api from './api';

export const couponService = {
  validateCoupon: async (code, cartAmount) => {
    const res = await api.post('/coupons/validate', { code, cartAmount });
    return res.data;
  }
};
