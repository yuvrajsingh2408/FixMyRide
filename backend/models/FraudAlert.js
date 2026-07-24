const mongoose = require('mongoose');

const fraudAlertSchema = new mongoose.Schema({
  type: { type: String, required: true, enum: ['FakeBooking', 'DuplicateAccount', 'SuspiciousPayment', 'FakeReview', 'GeoRiskLogin'] },
  sourceId: { type: mongoose.Schema.Types.ObjectId, required: true }, // ID of the booking, review, or user
  riskScore: { type: Number, required: true, min: 0, max: 100 },
  severity: { type: String, enum: ['Low', 'Medium', 'High', 'Critical'], required: true },
  details: { type: String },
  deviceFingerprint: { type: String },
  ipAddress: { type: String },
  geoCoordinates: {
    lat: { type: Number },
    lng: { type: Number }
  },
  status: { type: String, enum: ['Investigating', 'Resolved', 'Dismissed'], default: 'Investigating' }
}, { timestamps: true });

module.exports = mongoose.model('FraudAlert', fraudAlertSchema);
