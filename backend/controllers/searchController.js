const User = require('../models/User');
const Booking = require('../models/Booking');
const Invoice = require('../models/Invoice');
const Complaint = require('../models/Complaint');
const { successResponse } = require('../utils/apiResponse');

/**
 * Enterprise global search indexing across multiple database collections
 */
const globalSearch = async (req, res, next) => {
  try {
    const { q = '', category = 'All' } = req.query;
    if (!q.trim()) {
      return successResponse(res, 'Empty query results.', { users: [], bookings: [], invoices: [], complaints: [] });
    }

    const regex = { $regex: q, $options: 'i' };
    const results = {};

    if (category === 'All' || category === 'Users') {
      results.users = await User.find({
        $or: [{ name: regex }, { email: regex }]
      }, '-password -refreshToken').limit(5);
    }
    if (category === 'All' || category === 'Bookings') {
      results.bookings = await Booking.find({
        $or: [{ status: regex }, { paymentStatus: regex }]
      }).populate('customer', 'name email').limit(5);
    }
    if (category === 'All' || category === 'Invoices') {
      results.invoices = await Invoice.find({
        $or: [{ invoiceNumber: regex }, { paymentStatus: regex }]
      }).limit(5);
    }
    if (category === 'All' || category === 'Complaints') {
      results.complaints = await Complaint.find({
        $or: [{ issueType: regex }, { status: regex }]
      }).limit(5);
    }

    return successResponse(res, 'Enterprise search queries completed.', results);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  globalSearch
};
