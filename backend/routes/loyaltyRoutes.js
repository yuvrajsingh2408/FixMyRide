const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const authorize = require('../middleware/role');
const {
  getLoyaltyProfile,
  redeemRewardPoints,
  submitReferralCode
} = require('../controllers/loyaltyController');

router.use(auth);
router.use(authorize('Customer'));

router.get('/profile', getLoyaltyProfile);
router.post('/redeem', redeemRewardPoints);
router.post('/referral', submitReferralCode);

module.exports = router;
