const SystemConfig = require('../models/SystemConfig');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const calculateDynamicPrice = async (req, res, next) => {
  try {
    const { distance = 1, traffic = 'Low', weather = 'Sunny', demand = 'Low', emergencyLevel = 'Low' } = req.body;

    // Load configurations from DB or use default values if not configured yet
    let baseRate = 50;
    let perMileRate = 3.5;
    let trafficMultiplier = traffic === 'Heavy' ? 1.5 : traffic === 'Moderate' ? 1.2 : 1.0;
    let weatherMultiplier = weather === 'Rainy' ? 1.3 : weather === 'Snowy' ? 1.6 : 1.0;
    let emergencyMultiplier = emergencyLevel === 'High' ? 1.3 : emergencyLevel === 'Critical' ? 1.6 : emergencyLevel === 'Medium' ? 1.15 : 1.0;
    let weekendMultiplier = 1.15;
    let festivalMultiplier = 1.25;
    let nightMultiplier = 1.2;

    const config = await SystemConfig.findOne({ key: 'pricing_rules' });
    if (config && config.pricing) {
      baseRate = config.pricing.baseRate;
      perMileRate = config.pricing.perMileRate;
      trafficMultiplier = config.pricing.trafficMultipliers[traffic] || 1.0;
      weatherMultiplier = config.pricing.weatherMultipliers[weather] || 1.0;
      emergencyMultiplier = config.pricing.emergencyMultipliers[emergencyLevel] || 1.0;
      weekendMultiplier = config.pricing.weekendMultiplier;
      festivalMultiplier = config.pricing.festivalMultiplier;
      nightMultiplier = config.pricing.nightMultiplier;
    }

    // Basic distance charge
    const baseDistanceCharge = baseRate + (distance * perMileRate);

    // Apply multiplier parameters
    let currentMultiplier = 1.0;
    currentMultiplier *= trafficMultiplier;
    currentMultiplier *= weatherMultiplier;
    currentMultiplier *= emergencyMultiplier;

    // Date & Time multipliers
    const today = new Date();
    const currentHour = today.getHours();
    const isWeekend = today.getDay() === 0 || today.getDay() === 6;
    const isNight = currentHour >= 22 || currentHour < 6;

    let appliedDateMultipliers = [];
    if (isWeekend) {
      currentMultiplier *= weekendMultiplier;
      appliedDateMultipliers.push(`Weekend Multiplier (x${weekendMultiplier})`);
    }
    if (isNight) {
      currentMultiplier *= nightMultiplier;
      appliedDateMultipliers.push(`Night Operational Multiplier (x${nightMultiplier})`);
    }

    // Demand surge multiplier
    let demandMultiplier = 1.0;
    if (demand === 'Medium') demandMultiplier = 1.25;
    if (demand === 'High') demandMultiplier = 1.5;
    currentMultiplier *= demandMultiplier;

    const finalAmount = Math.round(baseDistanceCharge * currentMultiplier * 100) / 100;

    return successResponse(res, 'Price estimate computed successfully.', {
      baseRate,
      perMileRate,
      distance,
      baseDistanceCharge,
      multipliers: {
        traffic: trafficMultiplier,
        weather: weatherMultiplier,
        emergency: emergencyMultiplier,
        demand: demandMultiplier,
        dateMultipliers: appliedDateMultipliers
      },
      netMultiplier: Math.round(currentMultiplier * 100) / 100,
      totalAmount: finalAmount
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  calculateDynamicPrice
};
