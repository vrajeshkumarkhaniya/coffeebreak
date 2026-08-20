import User from '../models/User.js';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import Contact from '../models/Contact.js';
import { sendSuccess } from '../utils/sendResponse.js';

// @desc Get admin dashboard summary statistics
// @route GET /api/admin/stats
export const getAdminStats = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments({});
    const totalOrders = await Order.countDocuments({});
    const totalProducts = await Product.countDocuments({});
    const totalContacts = await Contact.countDocuments({});

    const pendingOrders = await Order.countDocuments({ orderStatus: 'Pending' });
    const lowStockProducts = await Product.find({ stock: { $lte: 5 } }).select('name stock price category image');

    const revenueResult = await Order.aggregate([
      { $match: { orderStatus: { $ne: 'Cancelled' } } },
      { $group: { _id: null, totalRevenue: { $sum: '$finalAmount' } } }
    ]);

    const totalRevenue = revenueResult.length > 0 ? revenueResult[0].totalRevenue : 0;

    const recentOrders = await Order.find({})
      .populate('user', 'fullName email')
      .sort({ createdAt: -1 })
      .limit(5);

    return sendSuccess(res, 200, 'Admin statistics fetched', {
      totalUsers,
      totalOrders,
      totalRevenue,
      pendingOrders,
      totalProducts,
      lowStockCount: lowStockProducts.length,
      lowStockProducts,
      totalContacts,
      recentOrders
    });
  } catch (error) {
    next(error);
  }
};
