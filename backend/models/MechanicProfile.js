const mongoose = require('mongoose');

const mechanicProfileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true, index: true },
  businessName: { type: String, trim: true },
  specializations: [{ type: String, trim: true }],
  experienceYears: { type: Number, default: 0 },
  hourlyRate: { type: Number, required: true },
  isAvailable: { type: Boolean, default: true },
  status: { type: String, enum: ['Pending', 'Verified', 'Suspended'], default: 'Pending' },
  documents: [{ type: String }],
  rating: { type: Number, default: 5.0, min: 1, max: 5 },
  ratingsCount: { type: Number, default: 0 },
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], default: [0, 0] } // [longitude, latitude]
  },
  address: { type: String, trim: true }
}, { timestamps: true });

mechanicProfileSchema.index({ status: 1, isAvailable: 1, location: '2dsphere' });
mechanicProfileSchema.index({ rating: -1, hourlyRate: 1 });

module.exports = mongoose.model('MechanicProfile', mechanicProfileSchema);
