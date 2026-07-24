const { getClient } = require('../config/redis');

class RedisService {
  /**
   * Get cached JSON data
   */
  static async get(key) {
    try {
      const client = getClient();
      const val = await client.get(key);
      if (!val) return null;
      return JSON.parse(val);
    } catch (err) {
      console.error(`Cache Read Error [${key}]:`, err.message);
      return null;
    }
  }

  /**
   * Set cache with TTL
   */
  static async set(key, value, ttlSeconds = 3600) {
    try {
      const client = getClient();
      const stringified = JSON.stringify(value);
      await client.setex(key, ttlSeconds, stringified);
      return true;
    } catch (err) {
      console.error(`Cache Write Error [${key}]:`, err.message);
      return false;
    }
  }

  /**
   * Delete specific key
   */
  static async del(key) {
    try {
      const client = getClient();
      await client.del(key);
      return true;
    } catch (err) {
      console.error(`Cache Delete Error [${key}]:`, err.message);
      return false;
    }
  }

  /**
   * Invalidate keys matching a pattern (e.g., keys: "fmr:dashboard:*")
   */
  static async invalidatePattern(pattern) {
    try {
      const client = getClient();
      const keys = await client.keys(pattern);
      if (keys && keys.length > 0) {
        for (const k of keys) {
          await client.del(k);
        }
      }
      return true;
    } catch (err) {
      console.error(`Cache Invalidation Error Pattern [${pattern}]:`, err.message);
      return false;
    }
  }

  // Domain Helper Keys
  static getDashboardKey(userId) { return `fmr:dashboard:${userId}`; }
  static getNotificationsKey(userId) { return `fmr:notifications:${userId}`; }
  static getMechanicsSearchKey(lat, lng, radius) { return `fmr:mechanics:search:${lat}:${lng}:${radius}`; }
  static getAnalyticsKey() { return `fmr:analytics:global`; }
  static getBookingKey(bookingId) { return `fmr:booking:${bookingId}`; }
  static getOtpKey(userIdOrPhone) { return `fmr:otp:${userIdOrPhone}`; }
  static getSessionKey(sessionId) { return `fmr:session:${sessionId}`; }

  // Custom Invalidation Shortcuts
  static async invalidateDashboard(userId) {
    return this.del(this.getDashboardKey(userId));
  }

  static async invalidateUserNotifications(userId) {
    return this.del(this.getNotificationsKey(userId));
  }

  static async invalidateAllNotifications() {
    return this.invalidatePattern('fmr:notifications:*');
  }

  static async invalidateMechanicsSearch() {
    return this.invalidatePattern('fmr:mechanics:search:*');
  }

  static async invalidateAnalytics() {
    return this.del(this.getAnalyticsKey());
  }

  static async invalidateBooking(bookingId) {
    return this.del(this.getBookingKey(bookingId));
  }
}

module.exports = RedisService;
