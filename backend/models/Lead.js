const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema({
  type: { 
    type: String, 
    required: true, 
    enum: ['Contact', 'Demo', 'MechanicApply', 'FleetInquiry', 'Partnership', 'Newsletter'] 
  },
  email: { type: String, required: true, trim: true },
  name: { type: String, trim: true },
  phone: { type: String, trim: true },
  message: { type: String },
  details: { type: mongoose.Schema.Types.Mixed, default: {} },
  status: { type: String, enum: ['New', 'Contacted', 'Qualified', 'Archived'], default: 'New' }
}, { timestamps: true });

module.exports = mongoose.model('Lead', leadSchema);
