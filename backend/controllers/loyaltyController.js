const User = require('../models/User');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const getLoyaltyProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return errorResponse(res, 'User not found.', [], 404);
    }

    return successResponse(res, 'Loyalty profile retrieved successfully.', {
      membershipTier: user.membershipTier || 'Silver',
      rewardPoints: user.rewardPoints || 0,
      walletBalance: user.walletBalance || 0,
      referralCode: user.referralCode,
      walletHistory: user.walletHistory || []
    });
  } catch (error) {
    next(error);
  }
};

const redeemRewardPoints = async (req, res, next) => {
  try {
    const { points } = req.body;
    if (!points || points < 100) {
      return errorResponse(res, 'A minimum redemption size of 100 points is required.', [], 400);
    }

    const user = await User.findById(req.user._id);
    if (user.rewardPoints < points) {
      return errorResponse(res, 'Insufficient reward points balance.', [], 400);
    }

    // Conversion rate: 100 points = $10 credit
    const walletCredit = Math.round((points / 100) * 10);
    
    user.rewardPoints -= points;
    user.walletBalance += walletCredit;

    user.walletHistory.push({
      transactionType: 'Credit',
      amount: walletCredit,
      description: `Redeemed ${points} reward points for wallet credit.`
    });

    // Auto promote membership tier based on lifetime redemptions or wallet reload
    if (user.walletBalance >= 500) {
      user.membershipTier = 'Platinum';
    } else if (user.walletBalance >= 200) {
      user.membershipTier = 'Gold';
    }

    await user.save();

    return successResponse(res, 'Points redeemed successfully.', {
      remainingPoints: user.rewardPoints,
      walletBalance: user.walletBalance,
      membershipTier: user.membershipTier
    });
  } catch (error) {
    next(error);
  }
};

const submitReferralCode = async (req, res, next) => {
  try {
    const { code } = req.body;
    if (!code) {
      return errorResponse(res, 'Referral code is required.', [], 400);
    }

    const currentUser = await User.findById(req.user._id);
    if (currentUser.referralCode === code) {
      return errorResponse(res, 'You cannot refer yourself.', [], 400);
    }

    // Check if user was already referred or has transactions (meaning not a new account)
    if (currentUser.walletHistory.some(t => t.description.includes('Referral'))) {
      return errorResponse(res, 'A referral code has already been applied to this account.', [], 400);
    }

    const referrer = await User.findOne({ referralCode: code });
    if (!referrer) {
      return errorResponse(res, 'Invalid referral code.', [], 404);
    }

    // Award rewards: $10 to referrer, $10 to referred user
    currentUser.walletBalance += 10;
    currentUser.walletHistory.push({
      transactionType: 'Credit',
      amount: 10,
      description: `Referral sign-up credit for entering code: ${code}`
    });
    await currentUser.save();

    referrer.walletBalance += 10;
    referrer.rewardPoints += 50; // Extra 50 loyalty points to referrer
    referrer.walletHistory.push({
      transactionType: 'Credit',
      amount: 10,
      description: `Referral referral reward for referring user: ${currentUser.name}`
    });
    await referrer.save();

    return successResponse(res, 'Referral code processed successfully.', {
      walletBalance: currentUser.walletBalance
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getLoyaltyProfile,
  redeemRewardPoints,
  submitReferralCode
};
