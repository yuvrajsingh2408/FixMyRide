const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const authorize = require('../middleware/role');
const {
  createFleetVehicle,
  getMyFleet,
  getFleetVehicleById,
  updateFleetVehicle,
  deleteFleetVehicle,
  getFleetAnalytics
} = require('../controllers/fleetController');

router.use(auth);
router.use(authorize('Customer'));

router.post('/', createFleetVehicle);
router.get('/', getMyFleet);
router.get('/analytics', getFleetAnalytics);
router.get('/:id', getFleetVehicleById);
router.put('/:id', updateFleetVehicle);
router.delete('/:id', deleteFleetVehicle);

module.exports = router;
