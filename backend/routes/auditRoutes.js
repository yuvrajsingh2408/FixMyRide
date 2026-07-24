const express = require('express');
const { getAuditLogs, exportAuditLogs } = require('../controllers/auditController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/role');

const router = express.Router();

router.use(auth);
router.use(authorize('Admin'));

router.get('/', getAuditLogs);
router.get('/export', exportAuditLogs);

module.exports = router;
