const express = require('express');
const { getMyNotifications, markAsRead, markAllAsRead, deleteNotification, getNotificationReminders, escalateSos } = require('../controllers/notifyController');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth);

router.get('/', getMyNotifications);
router.get('/reminders', getNotificationReminders);
router.post('/sos-escalation', escalateSos);
router.put('/read-all', markAllAsRead);
router.put('/:id/read', markAsRead);
router.delete('/:id', deleteNotification);

module.exports = router;
