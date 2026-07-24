const User = require('../models/User');
const MechanicProfile = require('../models/MechanicProfile');
const { generateAccessToken, generateRefreshToken, verifyRefreshToken } = require('../utils/tokenHelper');
const { successResponse, errorResponse } = require('../utils/apiResponse');
const { sendVerificationEmail, sendResetPasswordEmail, send2FaOtp } = require('../services/emailService');
const { logSystemAction } = require('./auditController');
const RedisService = require('../services/redisService');
const crypto = require('crypto');

const register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return errorResponse(res, 'A user with this email already exists.', [], 400);
    }

    const verificationToken = crypto.randomBytes(32).toString('hex');
    const verificationTokenExpires = Date.now() + 24 * 60 * 60 * 1000; // 24 hours

    const user = new User({
      name,
      email,
      password,
      role: role || 'Customer',
      verificationToken,
      verificationTokenExpires
    });

    await user.save();

    if (user.role === 'Mechanic') {
      const mechanicProfile = new MechanicProfile({
        user: user._id,
        hourlyRate: req.body.hourlyRate || 35,
        specializations: req.body.specializations || [],
        experienceYears: req.body.experienceYears || 0
      });
      await mechanicProfile.save();
    }

    await sendVerificationEmail(user.email, verificationToken);

    const ipAddress = req.ip || req.connection.remoteAddress;
    const userAgent = req.headers['user-agent'];
    await logSystemAction({
      userId: user._id,
      action: 'Admin Action',
      details: 'User registration recorded.',
      ipAddress,
      userAgent
    });

    return successResponse(res, 'Registration successful. Please verify your email.', {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isVerified: user.isVerified
      }
    }, 201);
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const ipAddress = req.ip || req.connection.remoteAddress;
    const userAgent = req.headers['user-agent'];

    const user = await User.findOne({ email });
    if (!user) {
      return errorResponse(res, 'Invalid email or password.', [], 400);
    }

    if (user.status === 'Suspended') {
      return errorResponse(res, 'Your account has been suspended by an administrator.', [], 403);
    }

    // Brute force lockout check
    if (user.isLocked()) {
      return errorResponse(
        res,
        `Account is temporarily locked. Please try again after ${new Date(user.lockUntil).toLocaleTimeString()}.`,
        [],
        400
      );
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      user.loginAttempts += 1;
      if (user.loginAttempts >= 5) {
        user.lockUntil = Date.now() + 15 * 60 * 1000; // 15 mins lockout
        await user.save();
        await logSystemAction({
          userId: user._id,
          action: 'Login',
          details: `Account temporarily locked due to 5 consecutive login failures. IP: ${ipAddress}`,
          ipAddress,
          userAgent
        });
        return errorResponse(res, 'Account locked. Too many failed login attempts. Please try again in 15 minutes.', [], 400);
      }
      await user.save();
      return errorResponse(res, 'Invalid email or password.', [], 400);
    }

    // Reset login failures on success
    user.loginAttempts = 0;
    user.lockUntil = undefined;
    await user.save();

    // Check 2FA requirement
    if (user.twoFactorEnabled) {
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      user.otpSecret = otp;
      user.otpExpires = Date.now() + 5 * 60 * 1000; // 5 mins
      await user.save();

      // Dispatch OTP Code
      await send2FaOtp(user.email, otp);
      
      // Store in Cache
      await RedisService.set(RedisService.getOtpKey(user._id.toString()), otp, 300);

      await logSystemAction({
        userId: user._id,
        action: 'Login',
        details: 'Two-Factor Authentication required. Dispatching OTP code.',
        ipAddress,
        userAgent
      });

      return successResponse(res, 'Two-factor authentication code sent.', {
        twoFactorRequired: true,
        userId: user._id
      });
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    user.refreshToken = refreshToken;
    await user.save();

    await logSystemAction({
      userId: user._id,
      action: 'Login',
      details: 'Logged in successfully.',
      ipAddress,
      userAgent
    });

    return successResponse(res, 'Logged in successfully.', {
      accessToken,
      refreshToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isVerified: user.isVerified,
        profileImage: user.profileImage
      }
    });
  } catch (error) {
    next(error);
  }
};

const logout = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return errorResponse(res, 'Refresh token is required.', [], 400);
    }

    const user = await User.findOne({ refreshToken });
    if (user) {
      user.refreshToken = undefined;
      await user.save();
      
      const ipAddress = req.ip || req.connection.remoteAddress;
      const userAgent = req.headers['user-agent'];
      await logSystemAction({
        userId: user._id,
        action: 'Logout',
        details: 'Logged out successfully.',
        ipAddress,
        userAgent
      });
    }

    return successResponse(res, 'Logged out successfully.');
  } catch (error) {
    next(error);
  }
};

const refresh = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return errorResponse(res, 'Refresh token is required.', [], 400);
    }

    const decoded = verifyRefreshToken(refreshToken);
    const user = await User.findOne({ _id: decoded.id, refreshToken });

    if (!user) {
      return errorResponse(res, 'Invalid or expired refresh token.', [], 401);
    }

    const newAccessToken = generateAccessToken(user);
    const newRefreshToken = generateRefreshToken(user);

    user.refreshToken = newRefreshToken;
    await user.save();

    return successResponse(res, 'Token refreshed successfully.', {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken
    });
  } catch (error) {
    return errorResponse(res, 'Invalid or expired refresh token.', [error.message], 401);
  }
};

const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return successResponse(res, 'If that email exists in our system, we have sent password reset instructions.');
    }

    const resetToken = crypto.randomBytes(32).toString('hex');
    user.passwordResetToken = resetToken;
    user.passwordResetExpires = Date.now() + 60 * 60 * 1000; // 1 hour
    await user.save();

    await sendResetPasswordEmail(user.email, resetToken);

    return successResponse(res, 'If that email exists in our system, we have sent password reset instructions.');
  } catch (error) {
    next(error);
  }
};

const resetPassword = async (req, res, next) => {
  try {
    const { token, newPassword } = req.body;
    const user = await User.findOne({
      passwordResetToken: token,
      passwordResetExpires: { $gt: Date.now() }
    });

    if (!user) {
      return errorResponse(res, 'Invalid or expired reset token.', [], 400);
    }

    user.password = newPassword;
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    user.refreshToken = undefined;
    await user.save();

    return successResponse(res, 'Password has been reset successfully. Please log in with your new password.');
  } catch (error) {
    next(error);
  }
};

const verifyEmail = async (req, res, next) => {
  try {
    const { token } = req.query;
    const user = await User.findOne({
      verificationToken: token,
      verificationTokenExpires: { $gt: Date.now() }
    });

    if (!user) {
      return errorResponse(res, 'Invalid or expired email verification token.', [], 400);
    }

    user.isVerified = true;
    user.verificationToken = undefined;
    user.verificationTokenExpires = undefined;
    await user.save();

    return successResponse(res, 'Email verified successfully. You can now log in.');
  } catch (error) {
    next(error);
  }
};

// Two-Factor Authentication Enable/Disable/Verify Endpoints
const enable2FA = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    user.twoFactorEnabled = true;
    await user.save();

    const ipAddress = req.ip || req.connection.remoteAddress;
    const userAgent = req.headers['user-agent'];
    await logSystemAction({
      userId: user._id,
      action: 'Profile Edit',
      details: 'Enabled Two-Factor Authentication settings.',
      ipAddress,
      userAgent
    });

    return successResponse(res, 'Two-factor authentication has been enabled.');
  } catch (error) {
    next(error);
  }
};

const disable2FA = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    user.twoFactorEnabled = false;
    user.otpSecret = undefined;
    user.otpExpires = undefined;
    await user.save();

    const ipAddress = req.ip || req.connection.remoteAddress;
    const userAgent = req.headers['user-agent'];
    await logSystemAction({
      userId: user._id,
      action: 'Profile Edit',
      details: 'Disabled Two-Factor Authentication settings.',
      ipAddress,
      userAgent
    });

    return successResponse(res, 'Two-factor authentication has been disabled.');
  } catch (error) {
    next(error);
  }
};

const verify2FA = async (req, res, next) => {
  try {
    const { userId, otp } = req.body;
    if (!userId || !otp) {
      return errorResponse(res, 'User ID and verification code (OTP) are required.', [], 400);
    }

    const user = await User.findById(userId);
    if (!user) {
      return errorResponse(res, 'User not found.', [], 400);
    }

    // Verify against cache if possible or fallback to db
    const cachedOtp = await RedisService.get(RedisService.getOtpKey(user._id.toString()));
    const finalOtpToCompare = cachedOtp || user.otpSecret;

    const isMatch = finalOtpToCompare === otp && user.otpExpires > Date.now();
    if (!isMatch) {
      return errorResponse(res, 'Invalid or expired verification code.', [], 400);
    }

    // Clear OTP settings
    user.otpSecret = undefined;
    user.otpExpires = undefined;
    
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);
    
    user.refreshToken = refreshToken;
    await user.save();

    // Invalidate Redis OTP cache
    await RedisService.del(RedisService.getOtpKey(user._id.toString()));

    const ipAddress = req.ip || req.connection.remoteAddress;
    const userAgent = req.headers['user-agent'];
    await logSystemAction({
      userId: user._id,
      action: 'Login',
      details: 'Verified Two-Factor Authentication OTP code successfully.',
      ipAddress,
      userAgent
    });

    return successResponse(res, 'Logged in successfully.', {
      accessToken,
      refreshToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isVerified: user.isVerified,
        profileImage: user.profileImage
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  logout,
  refresh,
  forgotPassword,
  resetPassword,
  verifyEmail,
  enable2FA,
  disable2FA,
  verify2FA
};
