const Chat = require('../models/Chat');
const Message = require('../models/Message');
const Booking = require('../models/Booking');
const ServiceRequest = require('../models/ServiceRequest');
const Notification = require('../models/Notification');
const User = require('../models/User');

const onlineUsers = new Map();

const socketHandler = (io) => {
  io.on('connection', async (socket) => {
    const userId = socket.user.id;
    const role = socket.user.role;
    
    let userName = 'User';
    try {
      const dbUser = await User.findById(userId).select('name');
      if (dbUser) userName = dbUser.name;
    } catch (err) {
      console.error('Socket user check error:', err.message);
    }

    onlineUsers.set(userId, {
      socketId: socket.id,
      role,
      name: userName,
      connectedAt: Date.now()
    });

    console.log(`Socket Auth Connected: ${userName} (${role}) - ${socket.id}`);

    io.emit('presence_update', {
      userId,
      role,
      name: userName,
      status: 'Online',
      lastSeen: null
    });

    socket.emit('online_users_list', Array.from(onlineUsers.entries()).map(([uid, info]) => ({
      userId: uid,
      role: info.role,
      name: info.name,
      status: 'Online'
    })));

    socket.on('joinRoom', ({ roomId }) => {
      socket.join(roomId);
      console.log(`Socket ${socket.id} joined room: ${roomId}`);
      socket.emit('roomJoined', { roomId });
    });

    socket.on('leaveRoom', ({ roomId }) => {
      socket.leave(roomId);
      console.log(`Socket ${socket.id} left room: ${roomId}`);
      socket.emit('roomLeft', { roomId });
    });

    socket.on('newBooking', async (bookingData) => {
      try {
        io.emit('newBooking_received', bookingData);
        io.to('Admin').emit('dashboard_stat_update', { event: 'newBooking', data: bookingData });
      } catch (err) {
        console.error('Socket newBooking error:', err.message);
      }
    });

    socket.on('bookingAccepted', async ({ bookingId }) => {
      try {
        const booking = await Booking.findById(bookingId)
          .populate('customer')
          .populate('mechanic')
          .populate('vehicle');

        if (booking) {
          io.to(booking.customer._id.toString()).emit('bookingUpdated', booking);
          io.emit('cancel_request_received', { bookingId });
          io.emit('bookingUpdated', booking);
        }
      } catch (err) {
        console.error('Socket bookingAccepted error:', err.message);
      }
    });

    socket.on('bookingUpdated', async (bookingData) => {
      try {
        io.to(bookingData._id.toString()).emit('bookingUpdated', bookingData);
        io.emit('bookingUpdated', bookingData);
      } catch (err) {
        console.error('Socket bookingUpdated error:', err.message);
      }
    });

    socket.on('mechanicLocationUpdated', ({ bookingId, lat, lng, eta, distance, routeProgress }) => {
      io.to(bookingId).emit('location_update', {
        lat,
        lng,
        eta,
        distance,
        routeProgress
      });
      io.emit('admin_location_update', {
        bookingId,
        lat,
        lng,
        eta,
        distance,
        routeProgress
      });
    });

    socket.on('newMessage', async ({ chatId, senderId, recipientId, text, attachments }) => {
      try {
        const message = new Message({
          chat: chatId,
          sender: senderId,
          text,
          attachments: attachments || []
        });

        await message.save();
        await Chat.findByIdAndUpdate(chatId, { lastMessage: message._id });

        const populatedMessage = {
          _id: message._id,
          chat: chatId,
          sender: { _id: senderId, name: userName },
          text,
          attachments: message.attachments,
          isRead: false,
          createdAt: message.createdAt
        };

        io.to(chatId).emit('message_received', populatedMessage);
        
        if (onlineUsers.has(recipientId)) {
          const recInfo = onlineUsers.get(recipientId);
          io.to(recInfo.socketId).emit('chat_notification', {
            chatId,
            senderId,
            text: text ? text.substring(0, 50) : 'Sent an attachment'
          });
        }
      } catch (err) {
        console.error('Socket newMessage error:', err.message);
      }
    });

    socket.on('typing', ({ chatId, userId }) => {
      socket.to(chatId).emit('typing', { chatId, userId, isTyping: true });
    });

    socket.on('stopTyping', ({ chatId, userId }) => {
      socket.to(chatId).emit('typing', { chatId, userId, isTyping: false });
    });

    socket.on('notification', (notificationData) => {
      if (notificationData.recipient && onlineUsers.has(notificationData.recipient.toString())) {
        const recSocket = onlineUsers.get(notificationData.recipient.toString()).socketId;
        io.to(recSocket).emit('notification_received', notificationData);
      } else {
        io.emit('notification_received', notificationData);
      }
    });

    socket.on('reviewAdded', (reviewData) => {
      io.emit('reviewAdded_received', reviewData);
    });

    socket.on('paymentReceived', (paymentData) => {
      io.emit('paymentReceived_received', paymentData);
    });

    socket.on('complaintCreated', (complaintData) => {
      io.emit('complaintCreated_received', complaintData);
    });

    socket.on('adminAnnouncement', (announcementData) => {
      io.emit('adminAnnouncement_received', announcementData);
    });

    socket.on('disconnect', () => {
      console.log(`Socket Disconnected: ${userName} - ${socket.id}`);
      onlineUsers.delete(userId);

      io.emit('presence_update', {
        userId,
        role,
        name: userName,
        status: 'Offline',
        lastSeen: new Date()
      });
    });
  });
};

module.exports = socketHandler;
