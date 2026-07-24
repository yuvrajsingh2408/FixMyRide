const Complaint = require('../models/Complaint');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const createComplaint = async (req, res, next) => {
  try {
    const { bookingId, category, title, description } = req.body;

    const complaint = new Complaint({
      creator: req.user._id,
      booking: bookingId || undefined,
      category,
      title,
      description
    });

    await complaint.save();
    return successResponse(res, 'Complaint ticket filed successfully.', complaint, 201);
  } catch (error) {
    next(error);
  }
};

const getMyComplaints = async (req, res, next) => {
  try {
    const complaints = await Complaint.find({ creator: req.user._id })
      .populate('booking')
      .sort({ createdAt: -1 });

    return successResponse(res, 'My complaints retrieved.', complaints);
  } catch (error) {
    next(error);
  }
};

const getComplaints = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status, priority } = req.query;
    const query = {};

    if (status) query.status = status;
    if (priority) query.priority = priority;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const complaints = await Complaint.find(query)
      .populate('creator', 'name email profileImage')
      .populate('booking')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const total = await Complaint.countDocuments(query);

    return successResponse(res, 'All complaints retrieved.', {
      complaints,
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

const updateComplaintStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, priority, resolutionNotes } = req.body;

    const complaint = await Complaint.findById(id);
    if (!complaint) {
      return errorResponse(res, 'Complaint ticket not found.', [], 404);
    }

    if (status) complaint.status = status;
    if (priority) complaint.priority = priority;
    if (resolutionNotes) complaint.resolutionNotes = resolutionNotes;

    await complaint.save();
    return successResponse(res, 'Complaint ticket updated successfully.', complaint);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createComplaint,
  getMyComplaints,
  getComplaints,
  updateComplaintStatus
};
