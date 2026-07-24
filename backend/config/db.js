const mongoose = require('mongoose');
const config = require('./loader');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(config.mongodbUri, {
      maxPoolSize: 50,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    console.log(`Please make sure your MongoDB instance is running at the configured URI.`);
    if (config.env === 'production') {
      process.exit(1);
    }
  }
};

module.exports = connectDB;
