const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const authorize = require('../middleware/role');
const {
  getSuperAdminSettings,
  updatePricingRules,
  addServicedCity,
  createPromoCoupon,
  getAuditLogConsole
} = require('../controllers/superAdminController');

// Lock to administrators only
router.use(auth);
router.use(authorize('Admin'));

router.get('/settings', getSuperAdminSettings);
router.put('/pricing', updatePricingRules);
router.post('/cities', addServicedCity);
router.post('/coupons', createPromoCoupon);
router.get('/auditlogs', getAuditLogConsole);

module.exports = router;
