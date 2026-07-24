const User = require('../models/User');
const Booking = require('../models/Booking');
const Invoice = require('../models/Invoice');
const { successResponse } = require('../utils/apiResponse');

const exportUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('name email role status createdAt');
    
    let csv = 'ID,Name,Email,Role,Status,Created At\n';
    users.forEach(u => {
      csv += `"${u._id}","${u.name}","${u.email}","${u.role}","${u.status}","${u.createdAt}"\n`;
    });

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=users_report.csv');
    return res.status(200).send(csv);
  } catch (error) {
    next(error);
  }
};

const exportBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find()
      .populate('customer', 'name email')
      .populate('mechanic', 'name email')
      .select('scheduledAt status totalAmount paymentStatus paymentMethod');

    let csv = 'Booking ID,Customer,Mechanic,Scheduled At,Status,Total Amount,Payment Status,Payment Method\n';
    bookings.forEach(b => {
      csv += `"${b._id}","${b.customer ? b.customer.name : 'N/A'}","${b.mechanic ? b.mechanic.name : 'N/A'}","${b.scheduledAt}","${b.status}","${b.totalAmount}","${b.paymentStatus}","${b.paymentMethod}"\n`;
    });

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=bookings_report.csv');
    return res.status(200).send(csv);
  } catch (error) {
    next(error);
  }
};

const exportInvoices = async (req, res, next) => {
  try {
    const invoices = await Invoice.find()
      .populate('customer', 'name email')
      .populate('mechanic', 'name email')
      .select('invoiceNumber baseAmount taxAmount totalAmount paymentStatus issuedAt');

    let csv = 'Invoice Number,Customer,Mechanic,Base Amount,Tax Amount,Total Amount,Payment Status,Issued At\n';
    invoices.forEach(inv => {
      csv += `"${inv.invoiceNumber}","${inv.customer ? inv.customer.name : 'N/A'}","${inv.mechanic ? inv.mechanic.name : 'N/A'}","${inv.baseAmount}","${inv.taxAmount}","${inv.totalAmount}","${inv.paymentStatus}","${inv.issuedAt}"\n`;
    });

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=invoices_report.csv');
    return res.status(200).send(csv);
  } catch (error) {
    next(error);
  }
};

const generateAdvancedReport = async (req, res, next) => {
  try {
    const { type = 'booking', format = 'csv' } = req.query;
    
    const Complaint = require('../models/Complaint');
    const User = require('../models/User');
    const Booking = require('../models/Booking');

    let data = [];
    let headers = '';
    let filename = `${type}_report.${format}`;

    if (type === 'booking') {
      const bookings = await Booking.find().populate('customer mechanic', 'name email');
      headers = 'Booking ID,Customer,Mechanic,Total Amount,Status,Date\n';
      data = bookings.map(b => ({
        id: b._id,
        customer: b.customer ? b.customer.name : 'N/A',
        mechanic: b.mechanic ? b.mechanic.name : 'N/A',
        amount: b.totalAmount,
        status: b.status,
        date: b.scheduledAt
      }));
    } else if (type === 'revenue') {
      const bookings = await Booking.find({ status: 'Completed' }).populate('customer', 'name');
      headers = 'Booking ID,Customer,Amount,Payment Status,Completed Date\n';
      data = bookings.map(b => ({
        id: b._id,
        customer: b.customer ? b.customer.name : 'N/A',
        amount: b.totalAmount,
        paymentStatus: b.paymentStatus,
        date: b.updatedAt
      }));
    } else if (type === 'complaint') {
      const complaints = await Complaint.find().populate('customer', 'name');
      headers = 'Complaint ID,Customer,Subject,Category,Status,Created At\n';
      data = complaints.map(c => ({
        id: c._id,
        customer: c.customer ? c.customer.name : 'N/A',
        subject: c.title,
        category: c.category || 'General',
        status: c.status,
        date: c.createdAt
      }));
    } else if (type === 'mechanic') {
      const mechanics = await User.find({ role: 'Mechanic' });
      headers = 'Mechanic ID,Name,Email,Status,Registered Date\n';
      data = mechanics.map(m => ({
        id: m._id,
        name: m.name,
        email: m.email,
        status: m.status,
        date: m.createdAt
      }));
    } else if (type === 'customer') {
      const customers = await User.find({ role: 'Customer' });
      headers = 'Customer ID,Name,Email,Membership,Wallet Balance,Registered Date\n';
      data = customers.map(c => ({
        id: c._id,
        name: c.name,
        email: c.email,
        membership: c.membershipTier || 'Silver',
        balance: c.walletBalance || 0,
        date: c.createdAt
      }));
    } else if (type === 'ai') {
      const AiAnalysis = require('../models/AiAnalysis');
      const analyses = await AiAnalysis.find().populate('customer', 'name');
      headers = 'Analysis ID,Customer,Issue Detected,Severity,Urgency,Date\n';
      data = analyses.map(a => ({
        id: a._id,
        customer: a.customer ? a.customer.name : 'N/A',
        issue: a.detectedIssue,
        severity: a.severity,
        urgency: a.urgency,
        date: a.createdAt
      }));
    }

    if (format === 'json') {
      return successResponse(res, 'Report details generated successfully.', data);
    }

    // Convert data to CSV format
    let csvContent = headers;
    data.forEach(row => {
      const values = Object.values(row).map(val => `"${String(val).replace(/"/g, '""')}"`);
      csvContent += values.join(',') + '\n';
    });

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename=${filename}`);
    return res.status(200).send(csvContent);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  exportUsers,
  exportBookings,
  exportInvoices,
  generateAdvancedReport
};
