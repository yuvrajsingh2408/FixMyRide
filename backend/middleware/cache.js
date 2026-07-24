const { getClient } = require('../config/redis');

/**
 * Express middleware to cache responses in Redis
 * @param {number} durationSeconds - Cache TTL in seconds
 */
const cacheMiddleware = (durationSeconds = 60) => {
  return async (req, res, next) => {
    // Only cache GET requests
    if (req.method !== 'GET') {
      return next();
    }

    const redis = getClient();
    const cacheKey = `cache:${req.originalUrl || req.url}`;

    try {
      const cached = await redis.get(cacheKey);
      if (cached) {
        res.setHeader('X-Cache', 'HIT');
        res.setHeader('Content-Type', 'application/json');
        return res.status(200).send(cached);
      }

      // Intercept res.send to cache response
      res.originalSend = res.send;
      res.send = function (body) {
        res.originalSend(body);
        // Only cache successful JSON responses
        if (res.statusCode === 200) {
          redis.setex(cacheKey, durationSeconds, body).catch(err => {
            console.error('Redis cache write error:', err);
          });
        }
      };

      res.setHeader('X-Cache', 'MISS');
      next();
    } catch (error) {
      console.warn('Cache middleware fallback bypass:', error.message);
      next();
    }
  };
};

/**
 * Add a token to the blacklist
 */
const blacklistToken = async (token, expirySeconds = 86400) => {
  try {
    const redis = getClient();
    const blacklistKey = `blacklist:${token}`;
    await redis.setex(blacklistKey, expirySeconds, '1');
    return true;
  } catch (error) {
    console.error('Failed to blacklist token:', error);
    return false;
  }
};

/**
 * Check if a token is blacklisted
 */
const isTokenBlacklisted = async (token) => {
  try {
    const redis = getClient();
    const blacklistKey = `blacklist:${token}`;
    const result = await redis.get(blacklistKey);
    return !!result;
  } catch (error) {
    console.error('Failed to check token blacklist:', error);
    return false;
  }
};

module.exports = {
  cacheMiddleware,
  blacklistToken,
  isTokenBlacklisted
};
