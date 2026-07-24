const express = require('express');
const { body, query } = require('express-validator');
const {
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
} = require('../controllers/authController');
const validate = require('../middleware/validator');
const auth = require('../middleware/auth');
const { authLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

router.post(
  '/register',
  authLimiter,
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('A valid email address is required'),
    body('password')
      .isStrongPassword({
        minLength: 8,
        minLowercase: 1,
        minUppercase: 1,
        minNumbers: 1,
        minSymbols: 1
      })
      .withMessage('Password must be at least 8 characters long, contain an uppercase letter, a lowercase letter, a number, and a symbol'),
    body('role').optional().isIn(['Customer', 'Mechanic']).withMessage('Role must be Customer or Mechanic')
  ],
  validate,
  register
);

router.post(
  '/login',
  authLimiter,
  [
    body('email').isEmail().withMessage('A valid email address is required'),
    body('password').notEmpty().withMessage('Password is required')
  ],
  validate,
  login
);

router.post(
  '/logout',
  [
    body('refreshToken').notEmpty().withMessage('Refresh token is required')
  ],
  validate,
  logout
);

router.post(
  '/refresh',
  [
    body('refreshToken').notEmpty().withMessage('Refresh token is required')
  ],
  validate,
  refresh
);

router.post(
  '/forgot-password',
  authLimiter,
  [
    body('email').isEmail().withMessage('A valid email address is required')
  ],
  validate,
  forgotPassword
);

router.post(
  '/reset-password',
  authLimiter,
  [
    body('token').notEmpty().withMessage('Reset token is required'),
    body('newPassword')
      .isStrongPassword({
        minLength: 8,
        minLowercase: 1,
        minUppercase: 1,
        minNumbers: 1,
        minSymbols: 1
      })
      .withMessage('New password must be at least 8 characters long, contain an uppercase letter, a lowercase letter, a number, and a symbol')
  ],
  validate,
  resetPassword
);

router.get(
  '/verify-email',
  [
    query('token').notEmpty().withMessage('Verification token is required')
  ],
  validate,
  verifyEmail
);

// Two-Factor Authentication (2FA) Routes
router.post('/enable-2fa', auth, enable2FA);
router.post('/disable-2fa', auth, disable2FA);
router.post(
  '/verify-2fa',
  [
    body('userId').notEmpty().withMessage('User ID is required'),
    body('otp').isLength({ min: 6, max: 6 }).withMessage('OTP must be exactly 6 digits')
  ],
  validate,
  verify2FA
);

module.exports = router;
