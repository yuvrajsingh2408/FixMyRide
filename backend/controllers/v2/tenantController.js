const Tenant = require('../../models/Tenant');
const { successResponse, errorResponse } = require('../../utils/apiResponse');

const createTenant = async (req, res, next) => {
  try {
    const { name, subdomain, branding, settings, subscriptionTier } = req.body;

    const existing = await Tenant.findOne({ subdomain: subdomain.toLowerCase() });
    if (existing) {
      return errorResponse(res, 'This subdomain name is already registered.', [], 400);
    }

    const tenant = new Tenant({
      name,
      subdomain: subdomain.toLowerCase(),
      branding: branding || { primaryColor: '#f97316', secondaryColor: '#1e293b', theme: 'light' },
      settings: settings || { allowCustomPricing: true, autoAssignMechanic: true },
      subscriptionTier: subscriptionTier || 'Free'
    });

    await tenant.save();
    return successResponse(res, 'SaaS company registered successfully.', tenant, 201);
  } catch (error) {
    next(error);
  }
};

const getTenants = async (req, res, next) => {
  try {
    const tenants = await Tenant.find().sort({ createdAt: -1 });
    return successResponse(res, 'SaaS companies list retrieved.', tenants);
  } catch (error) {
    next(error);
  }
};

const getTenantById = async (req, res, next) => {
  try {
    const tenant = await Tenant.findById(req.params.id);
    if (!tenant) {
      return errorResponse(res, 'SaaS company not found.', [], 404);
    }
    return successResponse(res, 'SaaS company details retrieved.', tenant);
  } catch (error) {
    next(error);
  }
};

const updateTenant = async (req, res, next) => {
  try {
    const tenant = await Tenant.findById(req.params.id);
    if (!tenant) {
      return errorResponse(res, 'SaaS company not found.', [], 404);
    }

    const fields = ['name', 'branding', 'settings', 'subscriptionTier', 'status'];
    fields.forEach(field => {
      if (req.body[field] !== undefined) {
        tenant[field] = req.body[field];
      }
    });

    await tenant.save();
    return successResponse(res, 'SaaS company updated successfully.', tenant);
  } catch (error) {
    next(error);
  }
};

const deleteTenant = async (req, res, next) => {
  try {
    const tenant = await Tenant.findByIdAndDelete(req.params.id);
    if (!tenant) {
      return errorResponse(res, 'SaaS company not found.', [], 404);
    }
    return successResponse(res, 'SaaS company deleted successfully.');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTenant,
  getTenants,
  getTenantById,
  updateTenant,
  deleteTenant
};
