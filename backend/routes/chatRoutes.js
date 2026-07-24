const express = require('express');
const { body } = require('express-validator');
const { getMyChats, getChatMessages, createOrGetChat } = require('../controllers/chatController');
const auth = require('../middleware/auth');
const validate = require('../middleware/validator');

const router = express.Router();

router.use(auth);

router.get('/', getMyChats);

router.get('/:chatId/messages', getChatMessages);

router.post(
  '/',
  [
    body('recipientId').isMongoId().withMessage('Invalid recipient user ID'),
    body('bookingId').optional().isMongoId().withMessage('Invalid booking ID')
  ],
  validate,
  createOrGetChat
);

module.exports = router;
