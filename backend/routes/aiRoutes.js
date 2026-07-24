const express = require('express');
const { assistantChat, getAssistantHistory, analyzeImage, getAnalysisLogs } = require('../controllers/aiController');
const auth = require('../middleware/auth');
const { upload, uploadCloud } = require('../middleware/cloudinary');

const router = express.Router();

router.use(auth);

router.post('/chat', assistantChat);
router.get('/chat/history', getAssistantHistory);
router.post('/analyze-image', upload.single('photo'), uploadCloud, analyzeImage);
router.get('/analysis/logs', getAnalysisLogs);

module.exports = router;
