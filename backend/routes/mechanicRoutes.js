const express = require('express');
const { body } = require('express-validator');
const { getMyProfile, updateMyProfile, getMechanics, verifyMechanic } = require('../controllers/mechanicController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/role');
const { uploadDocument } = require('../middleware/upload');
const validate = require('../middleware/validator');

const router = express.Router();

router.get('/profile', auth, authorize('Mechanic'), getMyProfile);

router.put('/profile', auth, authorize('Mechanic'), uploadDocument.array('documents', 5), updateMyProfile);

router.get('/', auth, getMechanics);

router.put(
  '/:id/verify',
  auth,
  authorize('Admin'),
  [
    body('status').isIn(['Verified', 'Suspended', 'Pending']).withMessage('Status must be Verified, Suspended or Pending')
  ],
  validate,
  verifyMechanic
);

module.exports = router;
