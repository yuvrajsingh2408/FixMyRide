const express = require('express');
const { body } = require('express-validator');
const { createVehicle, getMyVehicles, updateVehicle, deleteVehicle } = require('../controllers/vehicleController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/role');
const { uploadVehicle } = require('../middleware/upload');
const validate = require('../middleware/validator');

const router = express.Router();

router.use(auth);
router.use(authorize('Customer'));

router.post(
  '/',
  uploadVehicle.single('vehicleImage'),
  [
    body('make').notEmpty().withMessage('Make is required'),
    body('model').notEmpty().withMessage('Model is required'),
    body('year').isInt({ min: 1900, max: new Date().getFullYear() + 1 }).withMessage('A valid year is required'),
    body('licensePlate').notEmpty().withMessage('License plate is required')
  ],
  validate,
  createVehicle
);

router.get('/', getMyVehicles);

router.put(
  '/:id',
  uploadVehicle.single('vehicleImage'),
  [
    body('make').optional().notEmpty().withMessage('Make cannot be empty'),
    body('model').optional().notEmpty().withMessage('Model cannot be empty'),
    body('year').optional().isInt({ min: 1900, max: new Date().getFullYear() + 1 }).withMessage('A valid year is required'),
    body('licensePlate').optional().notEmpty().withMessage('License plate cannot be empty')
  ],
  validate,
  updateVehicle
);

router.delete('/:id', deleteVehicle);

module.exports = router;
