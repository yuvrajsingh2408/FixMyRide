const MechanicProfile = require('../models/MechanicProfile');
const User = require('../models/User');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const getMyProfile = async (req, res, next) => {
  try {
    const profile = await MechanicProfile.findOne({ user: req.user._id }).populate('user', '-password -refreshToken');
    if (!profile) {
      return errorResponse(res, 'Mechanic profile not found.', [], 404);
    }
    return successResponse(res, 'Mechanic profile retrieved.', profile);
  } catch (error) {
    next(error);
  }
};

const updateMyProfile = async (req, res, next) => {
  try {
    const { businessName, specializations, experienceYears, hourlyRate, address, isAvailable, lng, lat } = req.body;

    const profile = await MechanicProfile.findOne({ user: req.user._id });
    if (!profile) {
      return errorResponse(res, 'Mechanic profile not found.', [], 404);
    }

    if (businessName) profile.businessName = businessName;
    if (specializations) {
      profile.specializations = Array.isArray(specializations) ? specializations : specializations.split(',').map(s => s.trim());
    }
    if (experienceYears !== undefined) profile.experienceYears = Number(experienceYears);
    if (hourlyRate !== undefined) profile.hourlyRate = Number(hourlyRate);
    if (address) profile.address = address;
    if (isAvailable !== undefined) profile.isAvailable = isAvailable === 'true' || isAvailable === true;

    if (lng !== undefined && lat !== undefined) {
      profile.location = {
        type: 'Point',
        coordinates: [parseFloat(lng), parseFloat(lat)]
      };
    }

    if (req.files && req.files.length > 0) {
      const docPaths = req.files.map(file => `/uploads/documents/${file.filename}`);
      profile.documents = [...profile.documents, ...docPaths];
    }

    await profile.save();
    return successResponse(res, 'Mechanic profile updated successfully.', profile);
  } catch (error) {
    next(error);
  }
};

const getMechanics = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, sortBy = 'rating:desc', specialization, isAvailable, lat, lng, maxDistance = 10000, status } = req.query;

    const query = {};
    if (specialization) query.specializations = specialization;
    if (isAvailable !== undefined) query.isAvailable = isAvailable === 'true';
    if (status) query.status = status;

    if (lat && lng) {
      query.location = {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(lng), parseFloat(lat)]
          },
          $maxDistance: parseInt(maxDistance)
        }
      };
    }

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    let mechanicsQuery = MechanicProfile.find(query).populate('user', '-password -refreshToken');

    if (!lat || !lng) {
      const sort = {};
      const parts = sortBy.split(':');
      sort[parts[0]] = parts[1] === 'desc' ? -1 : 1;
      mechanicsQuery = mechanicsQuery.sort(sort);
    }

    const mechanics = await mechanicsQuery.skip(skip).limit(limitNum);
    const total = await MechanicProfile.countDocuments(query);

    return successResponse(res, 'Mechanics list retrieved.', {
      mechanics,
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

const verifyMechanic = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['Verified', 'Suspended', 'Pending'].includes(status)) {
      return errorResponse(res, 'Invalid status value.', [], 400);
    }

    const profile = await MechanicProfile.findById(id);
    if (!profile) {
      return errorResponse(res, 'Mechanic profile not found.', [], 404);
    }

    profile.status = status;
    await profile.save();

    return successResponse(res, `Mechanic verification status updated to ${status}.`, profile);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMyProfile,
  updateMyProfile,
  getMechanics,
  verifyMechanic
};
