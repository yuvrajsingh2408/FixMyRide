const Chat = require('../models/Chat');
const Message = require('../models/Message');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const getMyChats = async (req, res, next) => {
  try {
    const chats = await Chat.find({ participants: req.user._id })
      .populate('participants', 'name email role profileImage')
      .populate('booking')
      .populate('lastMessage')
      .sort({ updatedAt: -1 });

    return successResponse(res, 'Conversations list retrieved.', chats);
  } catch (error) {
    next(error);
  }
};

const getChatMessages = async (req, res, next) => {
  try {
    const { chatId } = req.params;
    const { page = 1, limit = 50 } = req.query;

    const chat = await Chat.findById(chatId);
    if (!chat) {
      return errorResponse(res, 'Conversation not found.', [], 404);
    }

    if (!chat.participants.includes(req.user._id.toString())) {
      return errorResponse(res, 'Access denied. You are not a member of this chat.', [], 403);
    }

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const messages = await Message.find({ chat: chatId })
      .populate('sender', 'name email profileImage')
      .sort({ createdAt: 1 })
      .skip(skip)
      .limit(limitNum);

    return successResponse(res, 'Messages list retrieved.', messages);
  } catch (error) {
    next(error);
  }
};

const createOrGetChat = async (req, res, next) => {
  try {
    const { recipientId, bookingId } = req.body;

    if (!recipientId) {
      return errorResponse(res, 'Recipient ID is required.', [], 400);
    }

    let chat = await Chat.findOne({
      participants: { $all: [req.user._id, recipientId] },
      booking: bookingId || null
    });

    if (!chat) {
      chat = new Chat({
        participants: [req.user._id, recipientId],
        booking: bookingId || undefined
      });
      await chat.save();
    }

    return successResponse(res, 'Conversation initialized.', chat);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMyChats,
  getChatMessages,
  createOrGetChat
};
