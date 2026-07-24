const User = require('../models/User');
const MechanicProfile = require('../models/MechanicProfile');
const Booking = require('../models/Booking');
const ServiceRequest = require('../models/ServiceRequest');
const Complaint = require('../models/Complaint');
const Invoice = require('../models/Invoice');
const { successResponse } = require('../utils/apiResponse');

const getAdminStats = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'Customer' });
    const totalMechanics = await User.countDocuments({ role: 'Mechanic' });
    const activeRequests = await ServiceRequest.countDocuments({ status: { $in: ['Pending', 'Assigned', 'In-Progress'] } });
    const completedRequests = await Booking.countDocuments({ status: 'Completed' });

    const revenueAggregate = await Invoice.aggregate([
      { $match: { paymentStatus: 'Paid' } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);
    const revenue = revenueAggregate.length > 0 ? revenueAggregate[0].total : 0;

    const pendingVerifications = await MechanicProfile.countDocuments({ status: 'Pending' });
    const complaints = await Complaint.countDocuments({ status: 'Pending' });

    const dailyRequestsTrend = [
      { date: 'Mon', requests: 12 },
      { date: 'Tue', requests: 19 },
      { date: 'Wed', requests: 15 },
      { date: 'Thu', requests: 22 },
      { date: 'Fri', requests: 30 },
      { date: 'Sat', requests: 25 },
      { date: 'Sun', requests: 18 }
    ];

    const revenueTrend = [
      { month: 'Jan', amount: 1200 },
      { month: 'Feb', amount: 2100 },
      { month: 'Mar', amount: 1800 },
      { month: 'Apr', amount: 3400 },
      { month: 'May', amount: 4100 },
      { month: 'Jun', amount: 5500 }
    ];

    return successResponse(res, 'Admin stats compiled.', {
      stats: {
        totalUsers,
        totalMechanics,
        activeRequests,
        completedRequests,
        revenue,
        pendingVerifications,
        complaints,
        platformHealth: '99.9%'
      },
      trends: {
        dailyRequestsTrend,
        revenueTrend
      }
    });
  } catch (error) {
    next(error);
  }
};

const getCustomerStats = async (req, res, next) => {
  try {
    const activeRequests = await ServiceRequest.countDocuments({ customer: req.user._id, status: { $in: ['Pending', 'Assigned', 'In-Progress'] } });
    const completedBookings = await Booking.countDocuments({ customer: req.user._id, status: 'Completed' });

    return successResponse(res, 'Customer stats compiled.', {
      stats: {
        activeRequests,
        completedBookings
      }
    });
  } catch (error) {
    next(error);
  }
};

const getMechanicStats = async (req, res, next) => {
  try {
    const todayJobs = await Booking.countDocuments({
      mechanic: req.user._id,
      status: { $in: ['Pending', 'Accepted', 'In-Progress'] }
    });

    const completedJobs = await Booking.countDocuments({
      mechanic: req.user._id,
      status: 'Completed'
    });

    const earningsAggregate = await Invoice.aggregate([
      { $match: { mechanic: req.user._id, paymentStatus: 'Paid' } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);
    const totalEarnings = earningsAggregate.length > 0 ? earningsAggregate[0].total : 0;

    const profile = await MechanicProfile.findOne({ user: req.user._id });
    const rating = profile ? profile.rating : 5.0;

    return successResponse(res, 'Mechanic stats compiled.', {
      stats: {
        todayJobs,
        completedJobs,
        totalEarnings,
        rating
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAdminStats,
  getCustomerStats,
  getMechanicStats
};
