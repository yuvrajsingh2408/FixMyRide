const Tenant = require('../models/Tenant');
const { errorResponse } = require('../utils/apiResponse');

/**
 * Resolves request-level tenant isolation context
 */
const tenantResolver = async (req, res, next) => {
  try {
    let tenantId = req.headers['x-tenant-id'] || req.query.tenantId;
    const apiKey = req.headers['x-api-key'];

    let tenant = null;

    // 1. Resolve via API Key if provided
    if (apiKey) {
      tenant = await Tenant.findOne({ apiKey, status: 'Active' });
    }
    // 2. Resolve via direct Tenant ID if provided
    else if (tenantId) {
      tenant = await Tenant.findOne({ _id: tenantId, status: 'Active' });
    }
    // 3. Resolve via subdomain name
    else {
      const host = req.headers.host || '';
      const parts = host.split('.');
      // Check if subdomain exists e.g. company.fixmyride.com
      if (parts.length > 2 && parts[0] !== 'www' && parts[0] !== 'localhost') {
        const subdomainName = parts[0].toLowerCase();
        tenant = await Tenant.findOne({ subdomain: subdomainName, status: 'Active' });
      }
    }

    if (tenant) {
      req.tenantId = tenant._id;
      req.tenant = tenant;
    }

    next();
  } catch (error) {
    console.error('Tenant resolver middleware error:', error);
    next(error);
  }
};

/**
 * Optional enforcement middleware - blocks request if tenant cannot be resolved
 */
const requireTenant = (req, res, next) => {
  if (!req.tenantId) {
    return errorResponse(res, 'Tenant context is required to access this resource. Please supply a valid tenant ID header.', [], 400);
  }
  next();
};

module.exports = {
  tenantResolver,
  requireTenant
};
