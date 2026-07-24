const Booking = require('../models/Booking');
const Invoice = require('../models/Invoice');
const ServiceRequest = require('../models/ServiceRequest');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const createBooking = async (req, res, next) => {
  try {
    const { mechanicId, vehicleId, serviceRequestId, scheduledAt, totalAmount, paymentMethod } = req.body;

    const booking = new Booking({
      customer: req.user._id,
      mechanic: mechanicId,
      vehicle: vehicleId,
      serviceRequest: serviceRequestId || undefined,
      scheduledAt,
      totalAmount,
      paymentMethod: paymentMethod || 'Cash'
    });

    await booking.save();

    if (serviceRequestId) {
      await ServiceRequest.findByIdAndUpdate(serviceRequestId, {
        status: 'Assigned',
        assignedMechanic: mechanicId
      });
    }

    return successResponse(res, 'Booking created successfully.', booking, 201);
  } catch (error) {
    next(error);
  }
};

const getMyBookings = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const query = {};

    if (req.user.role === 'Customer') {
      query.customer = req.user._id;
    } else if (req.user.role === 'Mechanic') {
      query.mechanic = req.user._id;
    }

    if (status) query.status = status;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const bookings = await Booking.find(query)
      .populate('customer', 'name email profileImage')
      .populate('mechanic', 'name email profileImage')
      .populate('vehicle')
      .populate('serviceRequest')
      .sort({ scheduledAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const total = await Booking.countDocuments(query);

    return successResponse(res, 'Bookings retrieved successfully.', {
      bookings,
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

const getBookings = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, sortBy = 'createdAt:desc', status, paymentStatus } = req.query;
    const query = {};

    if (status) query.status = status;
    if (paymentStatus) query.paymentStatus = paymentStatus;

    const sort = {};
    if (sortBy) {
      const parts = sortBy.split(':');
      sort[parts[0]] = parts[1] === 'desc' ? -1 : 1;
    }

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const bookings = await Booking.find(query)
      .populate('customer', 'name email')
      .populate('mechanic', 'name email')
      .populate('vehicle')
      .populate('serviceRequest')
      .sort(sort)
      .skip(skip)
      .limit(limitNum);

    const total = await Booking.countDocuments(query);

    return successResponse(res, 'All bookings retrieved successfully.', {
      bookings,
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

const getBookingById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const booking = await Booking.findById(id)
      .populate('customer', 'name email profileImage')
      .populate('mechanic', 'name email profileImage')
      .populate('vehicle')
      .populate('serviceRequest')
      .populate('invoice');

    if (!booking) {
      return errorResponse(res, 'Booking not found.', [], 404);
    }

    if (
      req.user.role !== 'Admin' &&
      booking.customer._id.toString() !== req.user._id.toString() &&
      booking.mechanic._id.toString() !== req.user._id.toString()
    ) {
      return errorResponse(res, 'Access denied. Unauthorized to view booking.', [], 403);
    }

    return successResponse(res, 'Booking details retrieved.', booking);
  } catch (error) {
    next(error);
  }
};

const updateBookingStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const booking = await Booking.findById(id);
    if (!booking) {
      return errorResponse(res, 'Booking not found.', [], 404);
    }

    if (
      req.user.role !== 'Admin' &&
      booking.customer.toString() !== req.user._id.toString() &&
      booking.mechanic.toString() !== req.user._id.toString()
    ) {
      return errorResponse(res, 'Access denied. Unauthorized modification.', [], 403);
    }

    booking.status = status;

    if (booking.serviceRequest) {
      let requestStatus = 'Pending';
      if (status === 'In-Progress') requestStatus = 'In-Progress';
      if (status === 'Completed') requestStatus = 'Resolved';
      if (status === 'Cancelled') requestStatus = 'Cancelled';

      await ServiceRequest.findByIdAndUpdate(booking.serviceRequest, { status: requestStatus });
    }

    if (status === 'Completed' && !booking.invoice) {
      const taxRate = 0.15;
      const baseAmount = booking.totalAmount;
      const taxAmount = baseAmount * taxRate;
      const invoiceNumber = 'INV-' + Date.now().toString().slice(-8);

      const invoice = new Invoice({
        booking: booking._id,
        invoiceNumber,
        customer: booking.customer,
        mechanic: booking.mechanic,
        baseAmount,
        taxAmount,
        totalAmount: baseAmount + taxAmount,
        items: [{ description: 'Vehicle Service Fee', amount: baseAmount }],
        paymentStatus: booking.paymentStatus
      });

      await invoice.save();
      booking.invoice = invoice._id;
    }

    await booking.save();
    return successResponse(res, `Booking status updated to ${status}.`, booking);
  } catch (error) {
    next(error);
  }
};

const updateBookingLocation = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { lat, lng, speed, heading } = req.body;

    const booking = await Booking.findById(id);
    if (!booking) {
      return errorResponse(res, 'Booking not found.', [], 404);
    }

    if (lat !== undefined && lng !== undefined) {
      booking.mechanicLatitude = parseFloat(lat);
      booking.mechanicLongitude = parseFloat(lng);
      booking.locationHistory.push({
        latitude: parseFloat(lat),
        longitude: parseFloat(lng)
      });
    }
    if (speed !== undefined) booking.speed = parseFloat(speed);
    if (heading !== undefined) booking.heading = parseFloat(heading);

    await booking.save();
    return successResponse(res, 'Booking location coordinates updated successfully.', booking);
  } catch (error) {
    next(error);
  }
};

const getBookingRoute = async (req, res, next) => {
  try {
    const { id } = req.params;
    const booking = await Booking.findById(id);
    if (!booking) {
      return errorResponse(res, 'Booking not found.', [], 404);
    }

    const geoJSON = {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [booking.longitude || -80.1918, booking.latitude || 25.7617]
          },
          properties: { name: 'Customer Destination Location' }
        },
        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [
              booking.mechanicLongitude || (booking.longitude || -80.1918) + 0.003,
              booking.mechanicLatitude || (booking.latitude || 25.7617) + 0.003
            ]
          },
          properties: { name: 'Mechanic Current Location' }
        },
        {
          type: 'Feature',
          geometry: {
            type: 'LineString',
            coordinates: [
              [booking.mechanicLongitude || (booking.longitude || -80.1918) + 0.003, booking.mechanicLatitude || (booking.latitude || 25.7617) + 0.003],
              [booking.longitude || -80.1918, booking.latitude || 25.7617]
            ]
          },
          properties: { name: 'Route Path' }
        }
      ]
    };

    return successResponse(res, 'Booking GeoJSON routing trace retrieved.', geoJSON);
  } catch (error) {
    next(error);
  }
};

const assignMechanicSmart = async (req, res, next) => {
  try {
    const { serviceRequestId } = req.body;
    if (!serviceRequestId) {
      return errorResponse(res, 'Service Request ID is required.', [], 400);
    }

    const ServiceRequest = require('../models/ServiceRequest');
    const MechanicProfile = require('../models/MechanicProfile');
    const User = require('../models/User');

    const serviceRequest = await ServiceRequest.findById(serviceRequestId);
    if (!serviceRequest) {
      return errorResponse(res, 'Service Request not found.', [], 404);
    }

    // Find all verified and available mechanics
    const profiles = await MechanicProfile.find({ isAvailable: true, status: 'Verified' }).populate('user');
    
    if (profiles.length === 0) {
      return errorResponse(res, 'No available mechanics found in the vicinity at the moment.', [], 404);
    }

    const calculatedRankings = [];

    for (const profile of profiles) {
      // Calculate distance (Haversine formula approximation or coordinate diff)
      const latDiff = Math.abs(serviceRequest.latitude - (profile.location.coordinates[1] || 0));
      const lngDiff = Math.abs(serviceRequest.longitude - (profile.location.coordinates[0] || 0));
      const estimatedDistanceMiles = Math.round((Math.sqrt(latDiff * latDiff + lngDiff * lngDiff) * 69) * 10) / 10 || 1.5;

      // Check current workload (number of active bookings)
      const activeWorkload = await Booking.countDocuments({ mechanic: profile.user._id, status: { $in: ['Pending', 'Accepted', 'In-Progress'] } });

      // Ranking math score formula
      const score = (profile.rating * 20) + (profile.experienceYears * 3) - (estimatedDistanceMiles * 8) - (activeWorkload * 12);
      const etaMinutes = Math.round(estimatedDistanceMiles * 4 + 5);

      calculatedRankings.push({
        mechanicId: profile.user._id,
        name: profile.user.name,
        email: profile.user.email,
        rating: profile.rating,
        experienceYears: profile.experienceYears,
        distance: estimatedDistanceMiles,
        workload: activeWorkload,
        eta: etaMinutes,
        score: Math.round(score * 100) / 100
      });
    }

    // Sort by matching score descending
    calculatedRankings.sort((a, b) => b.score - a.score);
    const bestMatch = calculatedRankings[0];

    // Assign to booking
    const booking = new Booking({
      customer: serviceRequest.customer,
      mechanic: bestMatch.mechanicId,
      vehicle: serviceRequest.vehicle,
      serviceRequest: serviceRequestId,
      scheduledAt: new Date(),
      totalAmount: 120, // default flat standard pricing
      paymentMethod: 'Cash'
    });
    await booking.save();

    serviceRequest.status = 'Assigned';
    serviceRequest.assignedMechanic = bestMatch.mechanicId;
    await serviceRequest.save();

    return successResponse(res, 'Mechanic assigned successfully via Smart Scheduler.', {
      bestMatch,
      rankings: calculatedRankings,
      booking
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getBookings,
  getBookingById,
  updateBookingStatus,
  updateBookingLocation,
  getBookingRoute,
  assignMechanicSmart
};
