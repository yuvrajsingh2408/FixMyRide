const mongoose = require('mongoose');

const fleetVehicleSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  make: { type: String, required: true, trim: true },
  model: { type: String, required: true, trim: true },
  year: { type: Number, required: true },
  licensePlate: { type: String, required: true, unique: true, uppercase: true, trim: true },
  color: { type: String, trim: true },
  fuelStatus: { type: Number, default: 100, min: 0, max: 100 },
  maintenanceDue: { type: Date, required: true },
  insuranceExpiry: { type: Date, required: true },
  driverName: { type: String, default: 'Unassigned', trim: true },
  isAvailable: { type: Boolean, default: true },
  odometer: { type: Number, default: 0 },
  status: { 
    type: String, 
    enum: ['Active', 'Maintenance', 'Out-of-Service'], 
    default: 'Active' 
  }
}, { timestamps: true });

module.exports = mongoose.model('FleetVehicle', fleetVehicleSchema);
