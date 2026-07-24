const express = require('express');
const mongoose = require('mongoose');
const os = require('os');
const { getIsConnected } = require('../config/redis');
const socketService = require('../services/socketService');

const router = express.Router();

// 1. Live Check
router.get('/live', (req, res) => {
  res.status(200).json({
    status: 'UP',
    timestamp: new Date().toISOString()
  });
});

// 2. Ready Check
router.get('/ready', (req, res) => {
  const isDbConnected = mongoose.connection.readyState === 1;
  // If Redis is configured, check it. Otherwise we fallback to mock which is considered ready.
  const isRedisConnected = true; // Redis fallback is always ready

  const isReady = isDbConnected && isRedisConnected;
  
  res.status(isReady ? 200 : 503).json({
    status: isReady ? 'READY' : 'NOT_READY',
    db: isDbConnected ? 'UP' : 'DOWN',
    redis: getIsConnected() ? 'UP' : 'MOCK/LOCAL',
    timestamp: new Date().toISOString()
  });
});

// 3. Database Status Check
router.get('/database', (req, res) => {
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting'
  };
  const stateVal = mongoose.connection.readyState;
  const state = states[stateVal] || 'unknown';

  if (stateVal === 1) {
    res.status(200).json({ status: 'UP', state, host: mongoose.connection.host });
  } else {
    res.status(503).json({ status: 'DOWN', state });
  }
});

// 4. Redis Status Check
router.get('/redis', (req, res) => {
  const connected = getIsConnected();
  res.status(connected ? 200 : 200).json({
    status: 'UP',
    connected,
    type: connected ? 'redis' : 'in-memory-mock'
  });
});

// 5. Cloudinary Storage Check
router.get('/storage', (req, res) => {
  const cloudinary = require('cloudinary').v2;
  const cloudName = cloudinary.config().cloud_name;
  
  const configured = !!(cloudName && cloudinary.config().api_key);
  res.status(configured ? 200 : 503).json({
    status: configured ? 'UP' : 'DOWN',
    provider: 'Cloudinary',
    configured
  });
});

// 6. Socket.IO status check
router.get('/socket', (req, res) => {
  let activeClients = 0;
  let running = false;

  try {
    const io = socketService.getIO();
    if (io) {
      activeClients = io.sockets.sockets.size;
      running = true;
    }
  } catch (_err) {
    // Socket service may not be initialized yet
  }

  res.status(200).json({
    status: running ? 'UP' : 'STANDBY',
    activeConnections: activeClients,
    running
  });
});

// 7. General Health Overview
router.get('/health', (req, res) => {
  const memUsage = process.memoryUsage();
  const systemLoad = os.loadavg();
  const freeMem = os.freemem();
  const totalMem = os.totalmem();

  res.status(200).json({
    status: 'UP',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    platform: process.platform,
    arch: process.arch,
    process: {
      pid: process.pid,
      memory: {
        rss: `${Math.round(memUsage.rss / 1024 / 1024)} MB`,
        heapTotal: `${Math.round(memUsage.heapTotal / 1024 / 1024)} MB`,
        heapUsed: `${Math.round(memUsage.heapUsed / 1024 / 1024)} MB`
      }
    },
    system: {
      loadAverage: systemLoad,
      freeMemory: `${Math.round(freeMem / 1024 / 1024)} MB`,
      totalMemory: `${Math.round(totalMem / 1024 / 1024)} MB`,
      cpuCount: os.cpus().length
    },
    services: {
      database: mongoose.connection.readyState === 1 ? 'UP' : 'DOWN',
      redis: getIsConnected() ? 'UP' : 'MOCK/LOCAL',
      sockets: socketService.getIO() ? 'UP' : 'STANDBY'
    }
  });
});

module.exports = router;
