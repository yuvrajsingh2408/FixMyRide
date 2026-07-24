const express = require('express');
const router = express.Router();
const auth = require('../../middleware/auth');
const authorize = require('../../middleware/role');

const {
  recommendMechanic,
  optimizeRoute,
  getFraudAlerts,
  investigateFraudAlert,
  getDemandForecast,
  getVehicleTwin,
  getWorkflows,
  createWorkflow
} = require('../../controllers/v3/aiEngineController');

const {
  scanOcrDocument,
  generateApiKey,
  triggerDatabaseBackup,
  getSecurityAudits,
  getDeveloperSpecs
} = require('../../controllers/v3/systemOpsController');

// Secure all V3 endpoints to authenticated administrators
router.use(auth);
router.use(authorize('Admin'));

// AI Recomendations and Route Optimization routes
router.post('/ai/recommend-mechanic', recommendMechanic);
router.post('/ai/route-optimize', optimizeRoute);

// Fraud scanner console routes
router.get('/fraud/alerts', getFraudAlerts);
router.put('/fraud/alerts/:id', investigateFraudAlert);

// Demand Forecasting route
router.get('/analytics/forecasting', getDemandForecast);

// Vehicle Digital Twin route
router.get('/vehicles/digital-twin/:vehicleId', getVehicleTwin);

// Visual Workflow engine routes
router.get('/workflow/engine', getWorkflows);
router.post('/workflow/engine/new', createWorkflow);

// OCR Document Scanner route
router.post('/ocr/scan', scanOcrDocument);

// Developer Portal routes
router.post('/developer/api-keys', generateApiKey);
router.get('/developer/specs', getDeveloperSpecs);

// Backups and threat audits routes
router.post('/backup/restore', triggerDatabaseBackup);
router.get('/security/center', getSecurityAudits);

module.exports = router;
