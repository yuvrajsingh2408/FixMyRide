const mongoose = require('mongoose');

const systemConfigSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true, index: true },
  cities: [{ type: String, trim: true }],
  pricing: {
    baseRate: { type: Number, default: 50 },
    perMileRate: { type: Number, default: 3.5 },
    trafficMultipliers: {
      Low: { type: Number, default: 1.0 },
      Moderate: { type: Number, default: 1.2 },
      Heavy: { type: Number, default: 1.5 }
    },
    weatherMultipliers: {
      Sunny: { type: Number, default: 1.0 },
      Rainy: { type: Number, default: 1.3 },
      Snowy: { type: Number, default: 1.6 }
    },
    emergencyMultipliers: {
      Low: { type: Number, default: 1.0 },
      Medium: { type: Number, default: 1.15 },
      High: { type: Number, default: 1.3 },
      Critical: { type: Number, default: 1.6 }
    },
    weekendMultiplier: { type: Number, default: 1.15 },
    festivalMultiplier: { type: Number, default: 1.25 },
    nightMultiplier: { type: Number, default: 1.2 }
  },
  coupons: [
    {
      code: { type: String, required: true, uppercase: true, trim: true },
      discountType: { type: String, enum: ['Percentage', 'Flat'], default: 'Percentage' },
      value: { type: Number, required: true },
      expiryDate: { type: Date, required: true },
      isActive: { type: Boolean, default: true }
    }
  ],
  subscriptions: [
    {
      name: { type: String, required: true },
      price: { type: Number, required: true },
      features: [{ type: String }],
      durationDays: { type: Number, default: 30 }
    }
  ],
  roles: [
    {
      roleName: { type: String, required: true },
      permissions: [{ type: String }]
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('SystemConfig', systemConfigSchema);
