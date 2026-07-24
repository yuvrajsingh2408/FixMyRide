const express = require('express');
const { body } = require('express-validator');
const { getMyInvoices, getInvoiceById, getInvoices, updatePaymentStatus } = require('../controllers/invoiceController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/role');
const validate = require('../middleware/validator');

const router = express.Router();

router.use(auth);

router.get('/my-invoices', getMyInvoices);

router.get('/', authorize('Admin'), getInvoices);

router.get('/:id', getInvoiceById);

router.put(
  '/:id/status',
  [
    body('paymentStatus').isIn(['Pending', 'Paid', 'Failed']).withMessage('Invalid payment status')
  ],
  validate,
  updatePaymentStatus
);

module.exports = router;
