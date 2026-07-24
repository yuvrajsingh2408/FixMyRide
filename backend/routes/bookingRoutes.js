const express = require('express');
const { body } = require('express-validator');
const { createBooking, getMyBookings, getBookings, getBookingById, updateBookingStatus, updateBookingLocation, getBookingRoute, assignMechanicSmart } = require('../controllers/bookingController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/role');
const validate = require('../middleware/validator');

const router = express.Router();

router.use(auth);

router.post(
  '/',
  authorize('Customer'),
  [
    body('mechanicId').isMongoId().withMessage('Invalid mechanic ID'),
    body('vehicleId').isMongoId().withMessage('Invalid vehicle ID'),
    body('serviceRequestId').optional().isMongoId().withMessage('Invalid service request ID'),
    body('scheduledAt').isISO8601().withMessage('A valid scheduled date is required'),
    body('totalAmount').isNumeric().withMessage('Total amount must be a number'),
    body('paymentMethod').optional().isIn(['Cash', 'Card', 'Online']).withMessage('Payment method must be Cash, Card, or Online')
  ],
  validate,
  createBooking
);

router.post('/assign-mechanic', assignMechanicSmart);
router.get('/my-bookings', getMyBookings);

router.get('/', authorize('Admin'), getBookings);

router.get('/:id', getBookingById);

router.put(
  '/:id/status',
  [
    body('status').isIn(['Pending', 'Accepted', 'In-Progress', 'Completed', 'Cancelled']).withMessage('Invalid booking status')
  ],
  validate,
  updateBookingStatus
);

router.put('/:id/location', updateBookingLocation);

router.get('/:id/route', getBookingRoute);

module.exports = router;
