const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, index: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['Customer', 'Mechanic', 'Admin'], default: 'Customer' },
  isVerified: { type: Boolean, default: false },
  verificationToken: String,
  verificationTokenExpires: Date,
  passwordResetToken: String,
  passwordResetExpires: Date,
  refreshToken: String,
  status: { type: String, enum: ['Active', 'Suspended'], default: 'Active' },
  profileImage: String,
  
  // Brute Force Protection
  loginAttempts: { type: Number, default: 0 },
  lockUntil: { type: Date },
  
  // Two Factor Authentication (2FA)
  twoFactorEnabled: { type: Boolean, default: false },
  twoFactorSecret: { type: String },
  otpSecret: { type: String },
  otpExpires: { type: Date },

  // Loyalty Program & Wallet
  membershipTier: { type: String, enum: ['Silver', 'Gold', 'Platinum'], default: 'Silver' },
  rewardPoints: { type: Number, default: 0 },
  walletBalance: { type: Number, default: 0 },
  referralCode: { type: String, unique: true, sparse: true },
  walletHistory: [
    {
      transactionType: { type: String, enum: ['Credit', 'Debit'], required: true },
      amount: { type: Number, required: true },
      description: { type: String, required: true },
      timestamp: { type: Date, default: Date.now }
    }
  ]
}, { timestamps: true });

userSchema.pre('save', async function(next) {
  // Generate referral code if absent
  if (!this.referralCode) {
    this.referralCode = 'FMR-' + Math.random().toString(36).substring(2, 7).toUpperCase();
  }

  if (!this.isModified('password')) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    next(err);
  }
});

userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.isLocked = function() {
  return !!(this.lockUntil && this.lockUntil > Date.now());
};

module.exports = mongoose.model('User', userSchema);
