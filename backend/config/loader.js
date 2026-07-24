require('dotenv').config();

const requiredSecrets = ['JWT_SECRET', 'MONGODB_URI'];
if (process.env.NODE_ENV === 'production') {
  const missing = requiredSecrets.filter(key => !process.env[key]);
  if (missing.length > 0) {
    console.error(`FATAL CONFIGURATION ERROR: Missing required production secrets: ${missing.join(', ')}`);
    process.exit(1);
  }
}

const config = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '5000', 10),
  mongodbUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/fixmyride',
  redis: {
    host: process.env.REDIS_HOST || '127.0.0.1',
    port: parseInt(process.env.REDIS_PORT || '6379', 10),
    password: process.env.REDIS_PASSWORD || null,
    url: process.env.REDIS_URL || null
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'fallback_secret_key_123!@#',
    accessExpiry: process.env.JWT_ACCESS_EXPIRY || '15m',
    refreshExpiry: process.env.JWT_REFRESH_EXPIRY || '7d'
  },
  corsOrigin: process.env.FRONTEND_URL || 'http://localhost:5173',
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    apiSecret: process.env.CLOUDINARY_API_SECRET
  },
  stripe: {
    secretKey: process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder',
    webhookSecret: process.env.STRIPE_WEBHOOK_SECRET
  },
  razorpay: {
    keyId: process.env.RAZORPAY_KEY_ID || 'rzp_test_placeholder',
    keySecret: process.env.RAZORPAY_KEY_SECRET || 'sec_test_placeholder'
  },
  twilio: {
    accountSid: process.env.TWILIO_ACCOUNT_SID || 'AC_placeholder',
    authToken: process.env.TWILIO_AUTH_TOKEN || 'token_placeholder',
    phoneNumber: process.env.TWILIO_PHONE_NUMBER || '+15555551212'
  },
  sentryDsn: process.env.SENTRY_DSN || null
};

module.exports = config;
