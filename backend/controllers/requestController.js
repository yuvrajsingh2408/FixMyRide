const ServiceRequest = require('../models/ServiceRequest');
const MechanicProfile = require('../models/MechanicProfile');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const createRequest = async (req, res, next) => {
  try {
    const { vehicleId, title, description, category, latitude, longitude, priority } = req.body;

    const request = new ServiceRequest({
      customer: req.user._id,
      vehicle: vehicleId,
      title,
      description,
      category,
      latitude,
      longitude,
      priority: priority || 'Medium'
    });

    await request.save();
    return successResponse(res, 'Roadside assistance request created successfully.', request, 201);
  } catch (error) {
    next(error);
  }
};

const getMyRequests = async (req, res, next) => {
  try {
    const requests = await ServiceRequest.find({ customer: req.user._id })
      .populate('vehicle')
      .populate('assignedMechanic', 'name email profileImage')
      .sort({ createdAt: -1 });

    return successResponse(res, 'My service requests retrieved.', requests);
  } catch (error) {
    next(error);
  }
};

const getRequests = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status, priority } = req.query;
    const query = {};

    if (status) query.status = status;
    if (priority) query.priority = priority;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const requests = await ServiceRequest.find(query)
      .populate('customer', 'name email')
      .populate('vehicle')
      .populate('assignedMechanic', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const total = await ServiceRequest.countDocuments(query);

    return successResponse(res, 'All service requests retrieved.', {
      requests,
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

const getNearRequests = async (req, res, next) => {
  try {
    const { lat, lng, maxDistance = 15000 } = req.query;

    if (!lat || !lng) {
      return errorResponse(res, 'Latitude and longitude coordinates are required.', [], 400);
    }

    const latitudeNum = parseFloat(lat);
    const longitudeNum = parseFloat(lng);

    const requests = await ServiceRequest.find({ status: 'Pending' })
      .populate('customer', 'name email profileImage')
      .populate('vehicle');

    const filtered = requests.filter(reqItem => {
      const R = 6371e3;
      const φ1 = (reqItem.latitude * Math.PI) / 180;
      const φ2 = (latitudeNum * Math.PI) / 180;
      const Δφ = ((latitudeNum - reqItem.latitude) * Math.PI) / 180;
      const Δλ = ((longitudeNum - reqItem.longitude) * Math.PI) / 180;

      const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
                Math.cos(φ1) * Math.cos(φ2) *
                Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

      const d = R * c;
      return d <= maxDistance;
    });

    return successResponse(res, 'Nearby emergency requests found.', filtered);
  } catch (error) {
    next(error);
  }
};

const assignMechanic = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { mechanicId } = req.body;

    const request = await ServiceRequest.findById(id);
    if (!request) {
      return errorResponse(res, 'Service request not found.', [], 404);
    }

    request.assignedMechanic = mechanicId;
    request.status = 'Assigned';
    await request.save();

    return successResponse(res, 'Mechanic assigned successfully.', request);
  } catch (error) {
    next(error);
  }
};

const updateRequestStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const request = await ServiceRequest.findById(id);
    if (!request) {
      return errorResponse(res, 'Service request not found.', [], 404);
    }

    request.status = status;
    await request.save();

    return successResponse(res, `Service request status updated to ${status}.`, request);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createRequest,
  getMyRequests,
  getRequests,
  getNearRequests,
  assignMechanic,
  updateRequestStatus
};
