const express = require('express');
const { body } = require('express-validator');
const { getProfile, updateProfile, getUsers, updateUserStatus, deleteUser } = require('../controllers/userController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/role');
const { uploadProfile } = require('../middleware/upload');
const validate = require('../middleware/validator');

const router = express.Router();

router.get('/profile', auth, getProfile);

router.put('/profile', auth, uploadProfile.single('profileImage'), updateProfile);

router.get('/', auth, authorize('Admin'), getUsers);

router.put(
  '/:id/status',
  auth,
  authorize('Admin'),
  [
    body('status').isIn(['Active', 'Suspended']).withMessage('Status must be Active or Suspended')
  ],
  validate,
  updateUserStatus
);

router.delete('/:id', auth, authorize('Admin'), deleteUser);

module.exports = router;
