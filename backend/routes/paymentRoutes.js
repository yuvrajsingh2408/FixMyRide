const express = require('express');
const { createOrder, verifyPayment, refundPayment, getPaymentHistory } = require('../controllers/paymentController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/role');

const router = express.Router();

// Apply global authorization validation middleware
router.use(auth);

router.post('/create-order', authorize('Customer'), createOrder);
router.post('/verify', authorize('Customer'), verifyPayment);
router.post('/refund', authorize('Admin'), refundPayment);
router.get('/history', getPaymentHistory);

module.exports = router;
