const ServiceRequest = require('../models/ServiceRequest');
const Vehicle = require('../models/Vehicle');
const FleetVehicle = require('../models/FleetVehicle');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const getPredictiveMaintenance = async (req, res, next) => {
  try {
    const { vehicleId } = req.params;

    // Check customer vehicle or fleet vehicle
    let vehicle = await Vehicle.findById(vehicleId);
    let currentOdometer = 12000; // default mock fallback

    if (!vehicle) {
      vehicle = await FleetVehicle.findById(vehicleId);
      if (vehicle) currentOdometer = vehicle.odometer;
    }

    if (!vehicle) {
      return errorResponse(res, 'Vehicle not found.', [], 404);
    }

    // Fetch history of resolutions matching this vehicle
    const history = await ServiceRequest.find({ vehicle: vehicleId, status: 'Resolved' });

    // AI Prediction Rules based on history counts and odometer values
    const tireIncidents = history.filter(h => h.category === 'Flat Tire').length;
    const batteryIncidents = history.filter(h => h.category === 'Battery').length;
    const engineIncidents = history.filter(h => h.category === 'Engine').length;

    // 1. Battery prediction
    let batteryRisk = Math.min(20 + (batteryIncidents * 25) + (currentOdometer > 50000 ? 30 : 0), 95);
    let batteryLife = Math.max(100 - batteryRisk, 5);

    // 2. Tyre prediction
    let tyreRisk = Math.min(15 + (tireIncidents * 30) + (currentOdometer > 40000 ? 25 : 0), 95);
    let tyreLife = Math.max(100 - tyreRisk, 5);

    // 3. Engine servicing prediction
    let engineRisk = Math.min(10 + (engineIncidents * 40) + (currentOdometer > 80000 ? 50 : 10), 95);
    let engineLife = Math.max(100 - engineRisk, 5);

    // 4. Oil change prediction
    let oilRisk = Math.min(25 + (currentOdometer % 7500) / 100, 95);
    let oilLife = Math.max(100 - oilRisk, 5);

    // 5. Brake maintenance prediction
    let brakeRisk = Math.min(15 + (currentOdometer > 60000 ? 40 : 10), 95);
    let brakeLife = Math.max(100 - brakeRisk, 5);

    const formatPrediction = (name, risk, life, cost, days) => {
      const targetDate = new Date();
      targetDate.setDate(targetDate.getDate() + days);

      let recommendation = 'Status optimal. Continue routine checks.';
      if (risk > 75) {
        recommendation = `CRITICAL: Schedule immediate ${name.toLowerCase()} replacement.`;
      } else if (risk > 45) {
        recommendation = `MODERATE: Schedule inspection and tune-up within 30 days.`;
      }

      return {
        component: name,
        riskScore: risk,
        remainingLife: `${life}%`,
        recommendation,
        estimatedCost: cost,
        estimatedDate: targetDate.toISOString().split('T')[0]
      };
    };

    const predictions = [
      formatPrediction('Battery Failure', batteryRisk, batteryLife, 150, Math.round(batteryLife * 3.6)),
      formatPrediction('Tyre Replacement', tyreRisk, tyreLife, 120, Math.round(tyreLife * 4.2)),
      formatPrediction('Engine Servicing', engineRisk, engineLife, 350, Math.round(engineLife * 5.0)),
      formatPrediction('Oil Change', oilRisk, oilLife, 75, Math.round(oilLife * 1.5)),
      formatPrediction('Brake Maintenance', brakeRisk, brakeLife, 200, Math.round(brakeLife * 2.8))
    ];

    return successResponse(res, 'AI Maintenance diagnostics complete.', {
      vehicleId,
      vehicleName: `${vehicle.make} ${vehicle.model} (${vehicle.licensePlate})`,
      odometer: currentOdometer,
      predictions
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPredictiveMaintenance
};
