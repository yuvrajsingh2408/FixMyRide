const rateLimit = require('express-rate-limit');
const { errorResponse } = require('../utils/apiResponse');

const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  handler: (req, res) => {
    return errorResponse(res, 'Too many requests from this IP, please try again after 15 minutes.', [], 429);
  }
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 15, // Limit each IP to 15 authentication attempts
  handler: (req, res) => {
    return errorResponse(res, 'Too many authentication attempts. Please try again after 15 minutes.', [], 429);
  }
});

module.exports = { globalLimiter, authLimiter };
