const FleetVehicle = require('../models/FleetVehicle');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const createFleetVehicle = async (req, res, next) => {
  try {
    const { make, model, year, licensePlate, color, fuelStatus, maintenanceDue, insuranceExpiry, driverName, odometer } = req.body;

    const existing = await FleetVehicle.findOne({ licensePlate });
    if (existing) {
      return errorResponse(res, 'A vehicle with this license plate is already registered.', [], 400);
    }

    const vehicle = new FleetVehicle({
      owner: req.user._id,
      make,
      model,
      year,
      licensePlate,
      color,
      fuelStatus: fuelStatus || 100,
      maintenanceDue,
      insuranceExpiry,
      driverName: driverName || 'Unassigned',
      odometer: odometer || 0
    });

    await vehicle.save();
    return successResponse(res, 'Fleet vehicle registered successfully.', vehicle, 201);
  } catch (error) {
    next(error);
  }
};

const getMyFleet = async (req, res, next) => {
  try {
    const fleet = await FleetVehicle.find({ owner: req.user._id }).sort({ createdAt: -1 });
    return successResponse(res, 'Fleet list retrieved successfully.', fleet);
  } catch (error) {
    next(error);
  }
};

const getFleetVehicleById = async (req, res, next) => {
  try {
    const vehicle = await FleetVehicle.findOne({ _id: req.params.id, owner: req.user._id });
    if (!vehicle) {
      return errorResponse(res, 'Fleet vehicle not found.', [], 404);
    }
    return successResponse(res, 'Fleet vehicle details retrieved.', vehicle);
  } catch (error) {
    next(error);
  }
};

const updateFleetVehicle = async (req, res, next) => {
  try {
    const vehicle = await FleetVehicle.findOne({ _id: req.params.id, owner: req.user._id });
    if (!vehicle) {
      return errorResponse(res, 'Fleet vehicle not found.', [], 404);
    }

    const fields = [
      'make', 'model', 'year', 'color', 'fuelStatus', 
      'maintenanceDue', 'insuranceExpiry', 'driverName', 
      'isAvailable', 'odometer', 'status'
    ];

    fields.forEach(field => {
      if (req.body[field] !== undefined) {
        vehicle[field] = req.body[field];
      }
    });

    await vehicle.save();
    return successResponse(res, 'Fleet vehicle updated successfully.', vehicle);
  } catch (error) {
    next(error);
  }
};

const deleteFleetVehicle = async (req, res, next) => {
  try {
    const vehicle = await FleetVehicle.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
    if (!vehicle) {
      return errorResponse(res, 'Fleet vehicle not found.', [], 404);
    }
    return successResponse(res, 'Fleet vehicle deleted successfully.');
  } catch (error) {
    next(error);
  }
};

const getFleetAnalytics = async (req, res, next) => {
  try {
    const fleet = await FleetVehicle.find({ owner: req.user._id });
    
    const totalVehicles = fleet.length;
    let availableCount = 0;
    let maintenanceCount = 0;
    let averageFuel = 0;
    let totalOdometer = 0;
    const maintenanceAlerts = [];
    const insuranceAlerts = [];

    const now = new Date();
    const thirtyDaysFromNow = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

    fleet.forEach(vehicle => {
      if (vehicle.isAvailable) availableCount++;
      if (vehicle.status === 'Maintenance') maintenanceCount++;
      averageFuel += vehicle.fuelStatus;
      totalOdometer += vehicle.odometer;

      // Checking maintenance alerts (due in next 30 days)
      if (new Date(vehicle.maintenanceDue) < thirtyDaysFromNow) {
        maintenanceAlerts.push({
          _id: vehicle._id,
          vehicle: `${vehicle.make} ${vehicle.model}`,
          licensePlate: vehicle.licensePlate,
          dueDate: vehicle.maintenanceDue
        });
      }

      // Checking insurance alerts (due in next 30 days)
      if (new Date(vehicle.insuranceExpiry) < thirtyDaysFromNow) {
        insuranceAlerts.push({
          _id: vehicle._id,
          vehicle: `${vehicle.make} ${vehicle.model}`,
          licensePlate: vehicle.licensePlate,
          expiryDate: vehicle.insuranceExpiry
        });
      }
    });

    return successResponse(res, 'Fleet analytics computed successfully.', {
      totalVehicles,
      availableVehicles: availableCount,
      underMaintenance: maintenanceCount,
      averageFuel: totalVehicles > 0 ? Math.round(averageFuel / totalVehicles) : 0,
      averageOdometer: totalVehicles > 0 ? Math.round(totalOdometer / totalVehicles) : 0,
      maintenanceAlerts,
      insuranceAlerts
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createFleetVehicle,
  getMyFleet,
  getFleetVehicleById,
  updateFleetVehicle,
  deleteFleetVehicle,
  getFleetAnalytics
};
