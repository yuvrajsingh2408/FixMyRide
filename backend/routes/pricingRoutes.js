const express = require('express');
const router = express.Router();
const { calculateDynamicPrice } = require('../controllers/pricingController');

// Allow public/auth calculations during checkout creation flows
router.post('/calculate', calculateDynamicPrice);

module.exports = router;
