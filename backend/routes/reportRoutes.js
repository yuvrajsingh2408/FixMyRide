const express = require('express');
const { exportUsers, exportBookings, exportInvoices, generateAdvancedReport } = require('../controllers/reportController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/role');

const router = express.Router();

router.use(auth);
router.use(authorize('Admin'));

router.get('/users', exportUsers);
router.get('/bookings', exportBookings);
router.get('/invoices', exportInvoices);
router.get('/export', generateAdvancedReport);

module.exports = router;
