const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  mechanic: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true },
  serviceRequest: { type: mongoose.Schema.Types.ObjectId, ref: 'ServiceRequest' },
  scheduledAt: { type: Date, required: true },
  status: {
    type: String,
    enum: ['Pending', 'Accepted', 'In-Progress', 'Completed', 'Cancelled'],
    default: 'Pending'
  },
  totalAmount: { type: Number, required: true },
  paymentStatus: { type: String, enum: ['Pending', 'Paid', 'Failed'], default: 'Pending' },
  paymentMethod: { type: String, enum: ['Cash', 'Card', 'Online'], default: 'Cash' },
  invoice: { type: mongoose.Schema.Types.ObjectId, ref: 'Invoice' },
  
  // Real-Time Location fields
  latitude: { type: Number, default: 25.7617 },
  longitude: { type: Number, default: -80.1918 },
  mechanicLatitude: { type: Number },
  mechanicLongitude: { type: Number },
  speed: { type: Number, default: 0 },
  heading: { type: Number, default: 0 },
  locationHistory: [
    {
      latitude: Number,
      longitude: Number,
      timestamp: { type: Date, default: Date.now }
    }
  ]
}, { timestamps: true });

bookingSchema.index({ customer: 1, status: 1 });
bookingSchema.index({ mechanic: 1, status: 1 });
bookingSchema.index({ status: 1, scheduledAt: 1 });

module.exports = mongoose.model('Booking', bookingSchema);
