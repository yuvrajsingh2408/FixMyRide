const express = require('express');
const { getSystemAnalytics, exportAnalyticsCSV, getPredictiveAnalytics } = require('../controllers/analyticsController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/role');

const router = express.Router();

router.use(auth);
router.use(authorize('Admin'));

router.get('/', getSystemAnalytics);
router.get('/predictive', getPredictiveAnalytics);
router.get('/export', exportAnalyticsCSV);

module.exports = router;
