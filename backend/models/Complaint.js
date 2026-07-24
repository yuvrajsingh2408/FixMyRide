const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
  creator: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking' },
  category: { type: String, required: true, trim: true },
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  priority: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Low' },
  status: {
    type: String,
    enum: ['Pending', 'Investigating', 'Resolved', 'Escalated'],
    default: 'Pending'
  },
  resolutionNotes: { type: String, trim: true }
}, { timestamps: true });

module.exports = mongoose.model('Complaint', complaintSchema);
