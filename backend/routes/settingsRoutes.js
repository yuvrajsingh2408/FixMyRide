const express = require('express');
const { getSettings, updateSettings } = require('../controllers/settingsController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/role');

const router = express.Router();

router.use(auth);

router.get('/', getSettings);

router.put('/', authorize('Admin'), updateSettings);

module.exports = router;
