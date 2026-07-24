const express = require('express');
const cors = require('cors');
const path = require('path');
const helmet = require('helmet');
const mongoSanitize = require('express-mongo-sanitize');
const xss = require('xss-clean');

// Config Loader
const config = require('./config/loader');

// Correlation and Security Middlewares
const { correlationIdMiddleware } = require('./middleware/correlationId');
const { ipBlocker, contentSecurityPolicy } = require('./middleware/security');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const { globalLimiter } = require('./middleware/rateLimiter');

// Routes
const healthRoutes = require('./routes/healthRoutes');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const vehicleRoutes = require('./routes/vehicleRoutes');
const mechanicRoutes = require('./routes/mechanicRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const requestRoutes = require('./routes/requestRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const notifyRoutes = require('./routes/notifyRoutes');
const complaintRoutes = require('./routes/complaintRoutes');
const invoiceRoutes = require('./routes/invoiceRoutes');
const settingsRoutes = require('./routes/settingsRoutes');
const reportRoutes = require('./routes/reportRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const chatRoutes = require('./routes/chatRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const aiRoutes = require('./routes/aiRoutes');
const auditRoutes = require('./routes/auditRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');
const searchRoutes = require('./routes/searchRoutes');
const cmsRoutes = require('./routes/cmsRoutes');
const fleetRoutes = require('./routes/fleetRoutes');
const loyaltyRoutes = require('./routes/loyaltyRoutes');
const pricingRoutes = require('./routes/pricingRoutes');
const superAdminRoutes = require('./routes/superAdminRoutes');
const predictiveMaintenanceRoutes = require('./routes/predictiveMaintenanceRoutes');
const tenantV2Routes = require('./routes/v2/tenantRoutes');
const enterpriseV3Routes = require('./routes/v3/enterpriseRoutes');
const publicRoutes = require('./routes/publicRoutes');
const { metricsMiddleware, getPrometheusMetrics } = require('./middleware/metrics');

const app = express();

// Request Correlation Tracking
app.use(correlationIdMiddleware);

// Metrics
app.use(metricsMiddleware);
app.get('/metrics', getPrometheusMetrics);

// Security configuration
app.use(ipBlocker);
app.use(helmet());
app.use(contentSecurityPolicy);

app.use(cors({
  origin: config.corsOrigin,
  credentials: true
}));

app.use(mongoSanitize());
app.use(xss());

// Size limit parsing to protect against DOS
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

app.use(logger);
app.use('/api', globalLimiter);

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health check endpoints mounted directly at root
app.use('/', healthRoutes);

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'FixMyRide API Service is running.',
    version: '1.0.0'
  });
});

// App Router endpoints
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/vehicles', vehicleRoutes);
app.use('/api/v1/mechanics', mechanicRoutes);
app.use('/api/v1/bookings', bookingRoutes);
app.use('/api/v1/requests', requestRoutes);
app.use('/api/v1/reviews', reviewRoutes);
app.use('/api/v1/notifications', notifyRoutes);
app.use('/api/v1/complaints', complaintRoutes);
app.use('/api/v1/invoices', invoiceRoutes);
app.use('/api/v1/settings', settingsRoutes);
app.use('/api/v1/reports', reportRoutes);
app.use('/api/v1/dashboard', dashboardRoutes);
app.use('/api/v1/chats', chatRoutes);
app.use('/api/v1/payment', paymentRoutes);
app.use('/api/v1/ai', aiRoutes);
app.use('/api/v1/audit', auditRoutes);
app.use('/api/v1/analytics', analyticsRoutes);
app.use('/api/v1/search', searchRoutes);
app.use('/api/v1/cms', cmsRoutes);
app.use('/api/v1/fleet', fleetRoutes);
app.use('/api/v1/loyalty', loyaltyRoutes);
app.use('/api/v1/pricing', pricingRoutes);
app.use('/api/v1/superadmin', superAdminRoutes);
app.use('/api/v1/predictive-maintenance', predictiveMaintenanceRoutes);
app.use('/api/v2/tenants', tenantV2Routes);
app.use('/api/v3', enterpriseV3Routes);
app.use('/api/v1/public', publicRoutes);

app.get('/ready', (req, res) => res.status(200).json({ status: 'READY', timestamp: new Date() }));
app.get('/live', (req, res) => res.status(200).json({ status: 'LIVE', timestamp: new Date() }));

if (config.env === 'production') {
  app.use(express.static(path.join(__dirname, 'public')));
  app.get('*', (req, res, next) => {
    if (req.originalUrl.startsWith('/api')) {
      return next();
    }
    res.sendFile(path.resolve(__dirname, 'public', 'index.html'));
  });
}

app.use((req, res, next) => {
  const err = new Error(`Cannot find requested route ${req.originalUrl}`);
  err.statusCode = 404;
  next(err);
});

app.use(errorHandler);

module.exports = app;
