const Redis = require('ioredis');
const config = require('./loader');

let redisClient = null;
let isRedisConnected = false;

// Custom in-memory mock cache fallback
const mockCacheMap = new Map();
const mockClient = {
  get: async (key) => {
    const data = mockCacheMap.get(key);
    if (!data) return null;
    if (data.expiry && Date.now() > data.expiry) {
      mockCacheMap.delete(key);
      return null;
    }
    return data.value;
  },
  set: async (key, value) => {
    mockCacheMap.set(key, { value, expiry: null });
    return 'OK';
  },
  setex: async (key, seconds, value) => {
    const expiry = Date.now() + (seconds * 1000);
    mockCacheMap.set(key, { value, expiry });
    return 'OK';
  },
  del: async (key) => {
    let deletedCount = 0;
    if (key.includes('*')) {
      const regex = new RegExp('^' + key.replace(/\*/g, '.*') + '$');
      for (const k of mockCacheMap.keys()) {
        if (regex.test(k)) {
          mockCacheMap.delete(k);
          deletedCount++;
        }
      }
    } else {
      if (mockCacheMap.has(key)) {
        mockCacheMap.delete(key);
        deletedCount = 1;
      }
    }
    return deletedCount;
  },
  keys: async (pattern) => {
    const regex = new RegExp('^' + pattern.replace(/\*/g, '.*') + '$');
    const matched = [];
    for (const key of mockCacheMap.keys()) {
      if (regex.test(key)) {
        // Expiry check
        const data = mockCacheMap.get(key);
        if (data.expiry && Date.now() > data.expiry) {
          mockCacheMap.delete(key);
        } else {
          matched.push(key);
        }
      }
    }
    return matched;
  },
  flushall: async () => {
    mockCacheMap.clear();
    return 'OK';
  },
  status: 'mock'
};

const initRedis = () => {
  const redisUrl = config.redis.url;
  const redisHost = config.redis.host;
  const redisPort = config.redis.port;
  const redisPassword = config.redis.password;

  if (config.env === 'test') {
    console.log('Redis Connection: Running in Test mode. Defaulting to in-memory mock cache.');
    redisClient = mockClient;
    return;
  }

  try {
    if (redisUrl) {
      redisClient = new Redis(redisUrl, {
        maxRetriesPerRequest: 1,
        enableOfflineQueue: false
      });
    } else {
      redisClient = new Redis({
        host: redisHost,
        port: redisPort,
        password: redisPassword,
        maxRetriesPerRequest: 1,
        enableOfflineQueue: false
      });
    }

    redisClient.on('connect', () => {
      isRedisConnected = true;
      console.log('Redis Connected Successfully.');
    });

    redisClient.on('error', (err) => {
      if (!isRedisConnected) {
        console.warn(`Redis connection failed (${err.message}). Falling back to in-memory mock cache.`);
        redisClient = mockClient;
      }
    });
  } catch (error) {
    console.warn(`Redis initialization failed: ${error.message}. Falling back to in-memory mock cache.`);
    redisClient = mockClient;
  }
};

initRedis();

const getClient = () => {
  if (!redisClient) {
    return mockClient;
  }
  return redisClient;
};

module.exports = {
  getClient,
  getIsConnected: () => isRedisConnected && (redisClient && redisClient.status !== 'mock')
};
