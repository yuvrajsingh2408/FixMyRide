const express = require('express');
const { body } = require('express-validator');
const { createComplaint, getMyComplaints, getComplaints, updateComplaintStatus } = require('../controllers/complaintController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/role');
const validate = require('../middleware/validator');

const router = express.Router();

router.use(auth);

router.post(
  '/',
  [
    body('category').notEmpty().withMessage('Category is required'),
    body('title').notEmpty().withMessage('Title is required'),
    body('description').notEmpty().withMessage('Description is required'),
    body('bookingId').optional().isMongoId().withMessage('Invalid booking ID')
  ],
  validate,
  createComplaint
);

router.get('/my-complaints', getMyComplaints);

router.get('/', authorize('Admin'), getComplaints);

router.put(
  '/:id',
  authorize('Admin'),
  [
    body('status').optional().isIn(['Pending', 'Investigating', 'Resolved', 'Escalated']).withMessage('Invalid status value'),
    body('priority').optional().isIn(['Low', 'Medium', 'High']).withMessage('Invalid priority value'),
    body('resolutionNotes').optional().trim()
  ],
  validate,
  updateComplaintStatus
);

module.exports = router;
