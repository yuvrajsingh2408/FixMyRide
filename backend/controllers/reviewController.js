const Review = require('../models/Review');
const Booking = require('../models/Booking');
const MechanicProfile = require('../models/MechanicProfile');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const createReview = async (req, res, next) => {
  try {
    const { bookingId, rating, comment } = req.body;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return errorResponse(res, 'Booking not found.', [], 404);
    }

    if (booking.customer.toString() !== req.user._id.toString()) {
      return errorResponse(res, 'Access denied. You can only review bookings you scheduled.', [], 403);
    }

    if (booking.status !== 'Completed') {
      return errorResponse(res, 'You can only review completed services.', [], 400);
    }

    const existingReview = await Review.findOne({ booking: bookingId });
    if (existingReview) {
      return errorResponse(res, 'You have already submitted a review for this booking.', [], 400);
    }

    const review = new Review({
      booking: bookingId,
      customer: req.user._id,
      mechanic: booking.mechanic,
      rating,
      comment
    });

    await review.save();

    const mechanicProfile = await MechanicProfile.findOne({ user: booking.mechanic });
    if (mechanicProfile) {
      const allReviews = await Review.find({ mechanic: booking.mechanic });
      const totalRatings = allReviews.reduce((sum, r) => sum + r.rating, 0);
      mechanicProfile.ratingsCount = allReviews.length;
      mechanicProfile.rating = parseFloat((totalRatings / allReviews.length).toFixed(1));
      await mechanicProfile.save();
    }

    return successResponse(res, 'Review submitted successfully.', review, 201);
  } catch (error) {
    next(error);
  }
};

const getMechanicReviews = async (req, res, next) => {
  try {
    const { mechanicId } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const reviews = await Review.find({ mechanic: mechanicId })
      .populate('customer', 'name profileImage')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const total = await Review.countDocuments({ mechanic: mechanicId });

    return successResponse(res, 'Mechanic reviews retrieved.', {
      reviews,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        pages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    next(error);
  }
};

const getReviews = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const reviews = await Review.find()
      .populate('customer', 'name profileImage')
      .populate('mechanic', 'name profileImage')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const total = await Review.countDocuments();

    return successResponse(res, 'All platform reviews retrieved.', {
      reviews,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        pages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createReview,
  getMechanicReviews,
  getReviews
};
