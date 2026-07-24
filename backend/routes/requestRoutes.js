const express = require('express');
const { body, query } = require('express-validator');
const { createRequest, getMyRequests, getRequests, getNearRequests, assignMechanic, updateRequestStatus } = require('../controllers/requestController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/role');
const validate = require('../middleware/validator');

const router = express.Router();

router.use(auth);

router.post(
  '/',
  authorize('Customer'),
  [
    body('vehicleId').isMongoId().withMessage('Invalid vehicle ID'),
    body('title').notEmpty().withMessage('Title is required'),
    body('description').notEmpty().withMessage('Description is required'),
    body('category').isIn(['Engine', 'Flat Tire', 'Battery', 'Towing', 'Lockout', 'Other']).withMessage('Invalid category'),
    body('latitude').isNumeric().withMessage('Latitude must be a number'),
    body('longitude').isNumeric().withMessage('Longitude must be a number'),
    body('priority').optional().isIn(['Low', 'Medium', 'High', 'Critical']).withMessage('Invalid priority value')
  ],
  validate,
  createRequest
);

router.get('/my-requests', authorize('Customer'), getMyRequests);

router.get(
  '/near',
  authorize('Mechanic'),
  [
    query('lat').isNumeric().withMessage('Latitude coordinate is required'),
    query('lng').isNumeric().withMessage('Longitude coordinate is required'),
    query('maxDistance').optional().isNumeric().withMessage('maxDistance must be a number')
  ],
  validate,
  getNearRequests
);

router.get('/', authorize('Admin'), getRequests);

router.put(
  '/:id/assign',
  authorize('Admin'),
  [
    body('mechanicId').isMongoId().withMessage('Invalid mechanic ID')
  ],
  validate,
  assignMechanic
);

router.put(
  '/:id/status',
  [
    body('status').isIn(['Pending', 'Assigned', 'In-Progress', 'Resolved', 'Cancelled']).withMessage('Invalid request status')
  ],
  validate,
  updateRequestStatus
);

module.exports = router;
