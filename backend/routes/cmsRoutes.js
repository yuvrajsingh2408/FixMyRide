const express = require('express');
const { getCmsByKey, updateCmsByKey, getAllCms } = require('../controllers/cmsController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/role');

const router = express.Router();

router.get('/', getAllCms);
router.get('/:key', getCmsByKey);
router.put('/:key', auth, authorize('Admin'), updateCmsByKey);

module.exports = router;
