require('dotenv').config();
const http = require('http');
const { Server } = require('socket.io');
const app = require('./app');
const connectDB = require('./config/db');
const socketHandler = require('./socket/socketHandler');
const socketService = require('./services/socketService');
const { verifyAccessToken } = require('./utils/tokenHelper');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  connectDB();

  const server = http.createServer(app);

  const io = new Server(server, {
    cors: {
      origin: process.env.FRONTEND_URL || 'http://localhost:5173',
      credentials: true
    }
  });

  io.use((socket, next) => {
    const token = socket.handshake.auth?.token || socket.handshake.query?.token;
    if (!token) {
      return next(new Error('Authentication error. No token provided.'));
    }

    try {
      const decoded = verifyAccessToken(token);
      socket.user = decoded;
      next();
    } catch (err) {
      return next(new Error('Authentication error. Invalid token.'));
    }
  });

  socketService.init(io);
  socketHandler(io);

  server.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(`FixMyRide Backend Server started on port ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`=========================================`);
  });

  const gracefulShutdown = () => {
    console.log('SIGTERM/SIGINT signal received. Starting graceful shutdown...');
    server.close(async () => {
      console.log('HTTP server closed.');
      try {
        const mongoose = require('mongoose');
        await mongoose.connection.close();
        console.log('MongoDB connection closed.');
        process.exit(0);
      } catch (err) {
        console.error('Error during graceful shutdown:', err);
        process.exit(1);
      }
    });
  };

  process.on('SIGTERM', gracefulShutdown);
  process.on('SIGINT', gracefulShutdown);
};

startServer();
