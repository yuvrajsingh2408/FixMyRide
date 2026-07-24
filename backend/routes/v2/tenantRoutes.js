const express = require('express');
const router = express.Router();
const auth = require('../../middleware/auth');
const authorize = require('../../middleware/role');
const {
  createTenant,
  getTenants,
  getTenantById,
  updateTenant,
  deleteTenant
} = require('../../controllers/v2/tenantController');

// Secure endpoints to system administrators only
router.use(auth);
router.use(authorize('Admin'));

router.post('/', createTenant);
router.get('/', getTenants);
router.get('/:id', getTenantById);
router.put('/:id', updateTenant);
router.delete('/:id', deleteTenant);

module.exports = router;
