const express = require('express');
const { body } = require('express-validator');
const { createReview, getMechanicReviews, getReviews } = require('../controllers/reviewController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/role');
const validate = require('../middleware/validator');

const router = express.Router();

router.use(auth);

router.post(
  '/',
  authorize('Customer'),
  [
    body('bookingId').isMongoId().withMessage('Invalid booking ID'),
    body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
    body('comment').optional().trim()
  ],
  validate,
  createReview
);

router.get('/mechanic/:mechanicId', getMechanicReviews);

router.get('/', authorize('Admin'), getReviews);

module.exports = router;
