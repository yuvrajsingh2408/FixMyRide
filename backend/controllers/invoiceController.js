const Invoice = require('../models/Invoice');
const Booking = require('../models/Booking');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const getMyInvoices = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const query = {};

    if (req.user.role === 'Customer') {
      query.customer = req.user._id;
    } else if (req.user.role === 'Mechanic') {
      query.mechanic = req.user._id;
    }

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const invoices = await Invoice.find(query)
      .populate('customer', 'name email')
      .populate('mechanic', 'name email')
      .populate('booking')
      .sort({ issuedAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const total = await Invoice.countDocuments(query);

    return successResponse(res, 'Invoices retrieved successfully.', {
      invoices,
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

const getInvoiceById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const invoice = await Invoice.findById(id)
      .populate('customer', 'name email')
      .populate('mechanic', 'name email')
      .populate('booking');

    if (!invoice) {
      return errorResponse(res, 'Invoice not found.', [], 404);
    }

    if (
      req.user.role !== 'Admin' &&
      invoice.customer._id.toString() !== req.user._id.toString() &&
      invoice.mechanic._id.toString() !== req.user._id.toString()
    ) {
      return errorResponse(res, 'Access denied. Unauthorized to view invoice.', [], 403);
    }

    return successResponse(res, 'Invoice retrieved.', invoice);
  } catch (error) {
    next(error);
  }
};

const getInvoices = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, paymentStatus } = req.query;
    const query = {};

    if (paymentStatus) query.paymentStatus = paymentStatus;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const invoices = await Invoice.find(query)
      .populate('customer', 'name email')
      .populate('mechanic', 'name email')
      .populate('booking')
      .sort({ issuedAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const total = await Invoice.countDocuments(query);

    return successResponse(res, 'All platform invoices retrieved.', {
      invoices,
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

const updatePaymentStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { paymentStatus } = req.body;

    const invoice = await Invoice.findById(id);
    if (!invoice) {
      return errorResponse(res, 'Invoice not found.', [], 404);
    }

    if (req.user.role !== 'Admin' && invoice.mechanic.toString() !== req.user._id.toString()) {
      return errorResponse(res, 'Access denied. Unauthorized modification.', [], 403);
    }

    invoice.paymentStatus = paymentStatus;
    if (paymentStatus === 'Paid') {
      invoice.paidAt = Date.now();
    }
    await invoice.save();

    await Booking.findByIdAndUpdate(invoice.booking, { paymentStatus });

    return successResponse(res, `Invoice status updated to ${paymentStatus}.`, invoice);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMyInvoices,
  getInvoiceById,
  getInvoices,
  updatePaymentStatus
};
