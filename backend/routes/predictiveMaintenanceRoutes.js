const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getPredictiveMaintenance } = require('../controllers/predictiveMaintenanceController');

router.use(auth);

router.get('/:vehicleId', getPredictiveMaintenance);

module.exports = router;
