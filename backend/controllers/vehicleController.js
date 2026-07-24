const Vehicle = require('../models/Vehicle');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const createVehicle = async (req, res, next) => {
  try {
    const { make, model, year, licensePlate, color } = req.body;

    const existingVehicle = await Vehicle.findOne({ licensePlate });
    if (existingVehicle) {
      return errorResponse(res, 'A vehicle with this license plate is already registered.', [], 400);
    }

    let vehicleImage = '';
    if (req.file) {
      vehicleImage = `/uploads/vehicles/${req.file.filename}`;
    }

    const vehicle = new Vehicle({
      owner: req.user._id,
      make,
      model,
      year,
      licensePlate,
      color,
      vehicleImage
    });

    await vehicle.save();
    return successResponse(res, 'Vehicle registered successfully.', vehicle, 201);
  } catch (error) {
    next(error);
  }
};

const getMyVehicles = async (req, res, next) => {
  try {
    const vehicles = await Vehicle.find({ owner: req.user._id });
    return successResponse(res, 'Vehicles retrieved successfully.', vehicles);
  } catch (error) {
    next(error);
  }
};

const updateVehicle = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { make, model, year, licensePlate, color } = req.body;

    const vehicle = await Vehicle.findOne({ _id: id, owner: req.user._id });
    if (!vehicle) {
      return errorResponse(res, 'Vehicle not found or unauthorized.', [], 404);
    }

    if (make) vehicle.make = make;
    if (model) vehicle.model = model;
    if (year) vehicle.year = year;
    if (color) vehicle.color = color;
    if (licensePlate) {
      const plateCheck = await Vehicle.findOne({ licensePlate, _id: { $ne: id } });
      if (plateCheck) {
        return errorResponse(res, 'A vehicle with this license plate is already registered.', [], 400);
      }
      vehicle.licensePlate = licensePlate;
    }

    if (req.file) {
      vehicle.vehicleImage = `/uploads/vehicles/${req.file.filename}`;
    }

    await vehicle.save();
    return successResponse(res, 'Vehicle updated successfully.', vehicle);
  } catch (error) {
    next(error);
  }
};

const deleteVehicle = async (req, res, next) => {
  try {
    const { id } = req.params;
    const vehicle = await Vehicle.findOneAndDelete({ _id: id, owner: req.user._id });
    if (!vehicle) {
      return errorResponse(res, 'Vehicle not found or unauthorized.', [], 404);
    }

    return successResponse(res, 'Vehicle deleted successfully.');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createVehicle,
  getMyVehicles,
  updateVehicle,
  deleteVehicle
};
