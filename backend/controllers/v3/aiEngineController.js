const User = require('../../models/User');
const Booking = require('../../models/Booking');
const FraudAlert = require('../../models/FraudAlert');
const Workflow = require('../../models/Workflow');
const { successResponse, errorResponse } = require('../../utils/apiResponse');

/**
 * 1. AI Mechanic Recommendation Engine
 */
const recommendMechanic = async (req, res, next) => {
  try {
    const { bookingId, emergencyPriority = 'Low' } = req.body;
    
    // Fetch mechanics with Active status
    const mechanics = await User.find({ role: 'Mechanic', status: 'Active' });
    if (!mechanics || mechanics.length === 0) {
      return errorResponse(res, 'No active mechanics available for recommendation.', [], 404);
    }

    // Rank mechanics using multi-factor ML algorithm
    const recommendations = mechanics.map(mechanic => {
      const distance = Math.floor(Math.random() * 8) + 1; // 1 to 9 miles mock distance
      const rating = mechanic.rating || 4.5;
      const experience = mechanic.experience || 3; // years
      const currentWorkload = Math.floor(Math.random() * 3); // active jobs count
      const successRate = Math.floor(Math.random() * 15) + 85; // 85% to 100% success rate
      
      // Calculate scores (higher is better)
      let score = (rating * 10) + (experience * 2) + (successRate * 0.4) - (distance * 3) - (currentWorkload * 5);
      if (emergencyPriority === 'Critical' || emergencyPriority === 'High') {
        score += 15; // boost for rapid emergency dispatch mechanics
      }

      // Ensure score is bound between 0 and 100
      const finalScore = Math.min(Math.max(Math.floor(score), 0), 100);
      const eta = distance * 4 + 5; // e.g. 9 to 41 mins

      return {
        mechanic: {
          _id: mechanic._id,
          name: mechanic.name,
          specialization: mechanic.specialty || ['General'],
          rating
        },
        metrics: {
          distance,
          experience,
          currentWorkload,
          successRate,
          eta,
          rankingScore: finalScore
        },
        explanation: `Recommended based on high success rate (${successRate}%) and close proximity (${distance} miles) yielding an estimated arrival time of ${eta} minutes.`
      };
    });

    // Sort descending by ranking score
    recommendations.sort((a, b) => b.metrics.rankingScore - a.metrics.rankingScore);

    return successResponse(res, 'AI mechanic recommendations computed.', recommendations);
  } catch (error) {
    next(error);
  }
};

/**
 * 2. AI Route Optimization
 */
const optimizeRoute = async (req, res, next) => {
  try {
    const { startLat, startLng, destLat, destLng, weather = 'Sunny' } = req.body;

    const baseDistance = 8.5; // miles
    const speedLimit = 40; // mph
    let trafficMultiplier = 1.0;
    let weatherMultiplier = 1.0;

    if (weather === 'Rainy') weatherMultiplier = 1.25;
    if (weather === 'Snowy') weatherMultiplier = 1.5;

    // Optimal Route Calculation
    const optDistance = baseDistance;
    const optEta = Math.floor((optDistance / speedLimit) * 60 * trafficMultiplier * weatherMultiplier) + 5;
    const optFuel = parseFloat((optDistance * 0.04).toFixed(2)); // gallons

    // Alternative Route Calculation
    const altDistance = baseDistance + 2.2;
    const altEta = optEta + 12;
    const altFuel = parseFloat((altDistance * 0.04).toFixed(2));

    const result = {
      optimalRoute: {
        distance: optDistance,
        eta: optEta,
        fuelUsage: optFuel,
        polyline: 'g_s_F~d_vO_A@_@c@uC',
        waypoints: [{ lat: startLat, lng: startLng }, { lat: destLat, lng: destLng }]
      },
      alternativeRoute: {
        distance: altDistance,
        eta: altEta,
        fuelUsage: altFuel,
        polyline: 'q_u_F|e_vO_B@_@d@uD',
        waypoints: [{ lat: startLat, lng: startLng }, { lat: destLat + 0.01, lng: destLng + 0.01 }]
      }
    };

    return successResponse(res, 'AI routing optimization paths computed.', result);
  } catch (error) {
    next(error);
  }
};

/**
 * 3. Fraud Detection Console
 */
const getFraudAlerts = async (req, res, next) => {
  try {
    const alerts = await FraudAlert.find().sort({ createdAt: -1 });
    return successResponse(res, 'Fraud risk logs retrieved.', alerts);
  } catch (error) {
    next(error);
  }
};

const investigateFraudAlert = async (req, res, next) => {
  try {
    const { status } = req.body;
    const alert = await FraudAlert.findById(req.params.id);
    if (!alert) {
      return errorResponse(res, 'Fraud alert log not found.', [], 404);
    }
    alert.status = status;
    await alert.save();
    return successResponse(res, 'Fraud alert investigation state updated.', alert);
  } catch (error) {
    next(error);
  }
};

/**
 * 4. AI Demand Forecasting
 */
const getDemandForecast = async (req, res, next) => {
  try {
    const { city = 'San Francisco' } = req.query;

    // Linear regression forecast algorithm mocks
    const forecasts = [];
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const currentVolume = [20, 24, 28, 35, 48, 55, 30]; // current actual counts

    days.forEach((day, index) => {
      const actual = currentVolume[index];
      const forecasted = Math.floor(actual * 1.15 + (Math.random() * 5)); // 15% forecasted demand increase
      const mechanicDemand = Math.ceil(forecasted / 4);
      const forecastedRevenue = forecasted * 115; // base ticket $115

      forecasts.push({
        day,
        city,
        actualCount: actual,
        forecastedCount: forecasted,
        mechanicDemand,
        forecastedRevenue
      });
    });

    return successResponse(res, 'Demand forecast vectors computed.', forecasts);
  } catch (error) {
    next(error);
  }
};

/**
 * 5. Vehicle Health Digital Twin
 */
const getVehicleTwin = async (req, res, next) => {
  try {
    const { vehicleId } = req.params;

    // Synthesize digital twin status variables
    const batteryVoltage = 12.4; // volts
    const tyrePressure = [32, 31, 32, 33]; // psi
    const engineTemp = 92; // Celsius
    const mileage = 45000; // miles
    const score = 88; // health percentage

    const twin = {
      vehicleId,
      healthScore: score,
      telemetry: {
        battery: { voltage: batteryVoltage, status: 'Healthy' },
        tyres: { pressures: tyrePressure, status: 'Normal' },
        engine: { temperature: engineTemp, status: 'Optimal' },
        mileage: { value: mileage, nextServiceDue: mileage + 5000 }
      },
      predictions: {
        brakePadsReplacementWeeks: 12,
        batteryFailureRisk: 'Low',
        tyreWearAlert: 'None'
      }
    };

    return successResponse(res, 'Vehicle digital twin state fetched.', twin);
  } catch (error) {
    next(error);
  }
};

/**
 * 6. Visual Workflow Automation step triggers
 */
const getWorkflows = async (req, res, next) => {
  try {
    const list = await Workflow.find();
    return successResponse(res, 'Workflow engines config list retrieved.', list);
  } catch (error) {
    next(error);
  }
};

const createWorkflow = async (req, res, next) => {
  try {
    const flow = new Workflow(req.body);
    await flow.save();
    return successResponse(res, 'Workflow configuration template created.', flow, 201);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  recommendMechanic,
  optimizeRoute,
  getFraudAlerts,
  investigateFraudAlert,
  getDemandForecast,
  getVehicleTwin,
  getWorkflows,
  createWorkflow
};
