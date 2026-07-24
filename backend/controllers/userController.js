const User = require('../models/User');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const getProfile = async (req, res, next) => {
  try {
    return successResponse(res, 'User profile retrieved.', req.user);
  } catch (error) {
    next(error);
  }
};

const updateProfile = async (req, res, next) => {
  try {
    const { name } = req.body;
    if (name) req.user.name = name;

    if (req.file) {
      req.user.profileImage = `/uploads/profiles/${req.file.filename}`;
    }

    await req.user.save();
    return successResponse(res, 'Profile updated successfully.', {
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
        profileImage: req.user.profileImage
      }
    });
  } catch (error) {
    next(error);
  }
};

const getUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, sortBy = 'createdAt:desc', role, search, status } = req.query;

    const query = {};
    if (role) query.role = role;
    if (status) query.status = status;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const sort = {};
    if (sortBy) {
      const parts = sortBy.split(':');
      sort[parts[0]] = parts[1] === 'desc' ? -1 : 1;
    }

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const users = await User.find(query)
      .sort(sort)
      .skip(skip)
      .limit(limitNum)
      .select('-password -refreshToken');

    const total = await User.countDocuments(query);

    return successResponse(res, 'Users retrieved successfully.', {
      users,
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

const updateUserStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['Active', 'Suspended'].includes(status)) {
      return errorResponse(res, 'Invalid status value.', [], 400);
    }

    const user = await User.findById(id);
    if (!user) {
      return errorResponse(res, 'User not found.', [], 404);
    }

    user.status = status;
    await user.save();

    return successResponse(res, `User status updated to ${status}.`, {
      id: user._id,
      status: user.status
    });
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await User.findByIdAndDelete(id);
    if (!user) {
      return errorResponse(res, 'User not found.', [], 404);
    }

    return successResponse(res, 'User deleted successfully.');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProfile,
  updateProfile,
  getUsers,
  updateUserStatus,
  deleteUser
};
