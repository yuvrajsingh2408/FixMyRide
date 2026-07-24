const express = require('express');
const { getAdminStats, getCustomerStats, getMechanicStats } = require('../controllers/dashboardController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/role');

const router = express.Router();

router.use(auth);

router.get('/admin', authorize('Admin'), getAdminStats);
router.get('/customer', authorize('Customer'), getCustomerStats);
router.get('/mechanic', authorize('Mechanic'), getMechanicStats);

module.exports = router;
