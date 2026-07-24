const express = require('express');
const { globalSearch } = require('../controllers/searchController');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth);

router.get('/', globalSearch);

module.exports = router;
