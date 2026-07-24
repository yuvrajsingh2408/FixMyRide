const SystemConfig = require('../models/SystemConfig');
const AuditLog = require('../models/AuditLog');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const getSuperAdminSettings = async (req, res, next) => {
  try {
    let settings = await SystemConfig.findOne({ key: 'pricing_rules' });
    if (!settings) {
      settings = new SystemConfig({
        key: 'pricing_rules',
        cities: ['New York', 'Los Angeles', 'Miami', 'Chicago', 'Houston'],
        pricing: {
          baseRate: 50,
          perMileRate: 3.5
        },
        coupons: [
          { code: 'WELCOME10', discountType: 'Percentage', value: 10, expiryDate: new Date(Date.now() + 365 * 24 * 3600 * 1000) }
        ]
      });
      await settings.save();
    }

    return successResponse(res, 'Super Admin configurations retrieved.', settings);
  } catch (error) {
    next(error);
  }
};

const updatePricingRules = async (req, res, next) => {
  try {
    const { baseRate, perMileRate, trafficMultipliers, weatherMultipliers, emergencyMultipliers, weekendMultiplier, festivalMultiplier, nightMultiplier } = req.body;

    let settings = await SystemConfig.findOne({ key: 'pricing_rules' });
    if (!settings) {
      settings = new SystemConfig({ key: 'pricing_rules' });
    }

    if (baseRate !== undefined) settings.pricing.baseRate = baseRate;
    if (perMileRate !== undefined) settings.pricing.perMileRate = perMileRate;
    if (trafficMultipliers !== undefined) settings.pricing.trafficMultipliers = trafficMultipliers;
    if (weatherMultipliers !== undefined) settings.pricing.weatherMultipliers = weatherMultipliers;
    if (emergencyMultipliers !== undefined) settings.pricing.emergencyMultipliers = emergencyMultipliers;
    if (weekendMultiplier !== undefined) settings.pricing.weekendMultiplier = weekendMultiplier;
    if (festivalMultiplier !== undefined) settings.pricing.festivalMultiplier = festivalMultiplier;
    if (nightMultiplier !== undefined) settings.pricing.nightMultiplier = nightMultiplier;

    await settings.save();
    return successResponse(res, 'Pricing rules updated successfully.', settings);
  } catch (error) {
    next(error);
  }
};

const addServicedCity = async (req, res, next) => {
  try {
    const { city } = req.body;
    if (!city) {
      return errorResponse(res, 'City name is required.', [], 400);
    }

    let settings = await SystemConfig.findOne({ key: 'pricing_rules' });
    if (!settings) {
      settings = new SystemConfig({ key: 'pricing_rules', cities: [] });
    }

    if (settings.cities.includes(city)) {
      return errorResponse(res, 'This city is already configured as active.', [], 400);
    }

    settings.cities.push(city);
    await settings.save();

    return successResponse(res, 'City added successfully.', settings.cities);
  } catch (error) {
    next(error);
  }
};

const createPromoCoupon = async (req, res, next) => {
  try {
    const { code, discountType, value, expiryDate } = req.body;
    if (!code || !value || !expiryDate) {
      return errorResponse(res, 'Promo code, discount value, and expiry date are required.', [], 400);
    }

    let settings = await SystemConfig.findOne({ key: 'pricing_rules' });
    if (!settings) {
      settings = new SystemConfig({ key: 'pricing_rules', coupons: [] });
    }

    const exists = settings.coupons.some(c => c.code === code.toUpperCase());
    if (exists) {
      return errorResponse(res, 'A coupon with this code already exists.', [], 400);
    }

    settings.coupons.push({
      code: code.toUpperCase(),
      discountType: discountType || 'Percentage',
      value,
      expiryDate,
      isActive: true
    });

    await settings.save();
    return successResponse(res, 'Promo coupon created successfully.', settings.coupons);
  } catch (error) {
    next(error);
  }
};

const getAuditLogConsole = async (req, res, next) => {
  try {
    const logs = await AuditLog.find({})
      .populate('actor', 'name email role')
      .sort({ createdAt: -1 })
      .limit(50);
    return successResponse(res, 'System audit logs retrieved successfully.', logs);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSuperAdminSettings,
  updatePricingRules,
  addServicedCity,
  createPromoCoupon,
  getAuditLogConsole
};
