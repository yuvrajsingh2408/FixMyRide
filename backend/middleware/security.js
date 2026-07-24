const { securityLogger } = require('../utils/logger');
const { errorResponse } = require('../utils/apiResponse');

// Simple dynamic IP blocklist loaded from ENV
const blockedIPs = new Set(
  (process.env.BLOCKED_IPS || '')
    .split(',')
    .map(ip => ip.trim())
    .filter(Boolean)
);

/**
 * IP Blocklist checking middleware
 */
const ipBlocker = (req, res, next) => {
  const clientIp = req.ip || req.connection.remoteAddress;
  if (blockedIPs.has(clientIp)) {
    securityLogger.warn(`Blocked request from banned IP: ${clientIp}`, {
      url: req.originalUrl,
      method: req.method
    });
    return errorResponse(res, 'Access denied. Banned connection.', [], 403);
  }
  next();
};

/**
 * Custom Content Security Policy
 */
const contentSecurityPolicy = (req, res, next) => {
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; " +
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://maps.googleapis.com https://js.stripe.com https://checkout.razorpay.com; " +
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
    "img-src 'self' data: blob: https://res.cloudinary.com https://maps.gstatic.com https://maps.googleapis.com; " +
    "connect-src 'self' wss: ws: https: https://maps.googleapis.com https://api.stripe.com; " +
    "frame-src 'self' https://js.stripe.com https://api.razorpay.com; " +
    "font-src 'self' https://fonts.gstatic.com;"
  );
  next();
};

module.exports = {
  ipBlocker,
  contentSecurityPolicy,
  blockedIPs
};
