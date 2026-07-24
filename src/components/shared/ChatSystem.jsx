import React, { useState, useEffect, useRef } from 'react';
import { FaSearch, FaPaperclip, FaSmile, FaPaperPlane, FaUserCircle, FaCircle, FaWrench, FaLifeRing } from 'react-icons/fa';
import { useSocket } from '../../context/SocketContext';
import Button from '../Button';

/**
 * Reusable Support and Responder Chat System
 */
const ChatSystem = ({ initialRole = 'Customer' }) => {
  // Search state
  const [searchTerm, setSearchTerm] = useState('');
  
  // Conversations list state
  const [conversations, setConversations] = useState([
    {
      id: 'c1',
      name: 'Robert Miller (Mechanic)',
      role: 'Mechanic',
      avatar: 'RM',
      online: true,
      lastMessage: 'I have loaded the flat tyre repair tools, heading over.',
      time: '10:45 AM',
      unread: 1,
      messages: [
        { id: 'm1-1', text: 'Hello, I received your breakdown call.', sender: 'them', time: '10:40 AM' },
        { id: 'm1-2', text: 'Great, thank you. I am parked near the supermarket entrance.', sender: 'me', time: '10:42 AM' },
        { id: 'm1-3', text: 'I have loaded the flat tyre repair tools, heading over.', sender: 'them', time: '10:45 AM' }
      ]
    },
    {
      id: 'c2',
      name: 'Support Agent (Sarah)',
      role: 'Support',
      avatar: 'SA',
      online: true,
      lastMessage: 'Is your billing issue resolved now?',
      time: 'Yesterday',
      unread: 0,
      messages: [
        { id: 'm2-1', text: 'Welcome to FixMyRide Customer Support.', sender: 'them', time: 'Yesterday' },
        { id: 'm2-2', text: 'Hi, I had a query regarding towing limits under premium tier.', sender: 'me', time: 'Yesterday' },
        { id: 'm2-3', text: 'Towing is free up to 15 miles. Beyond that, it is $2.50 per mile.', sender: 'them', time: 'Yesterday' },
        { id: 'm2-4', text: 'Is your billing issue resolved now?', sender: 'them', time: 'Yesterday' }
      ]
    },
    {
      id: 'c3',
      name: 'Platform Admin Desk',
      role: 'Admin',
      avatar: 'AD',
      online: false,
      lastMessage: 'Your identity document check passed successfully.',
      time: '3 days ago',
      unread: 0,
      messages: [
        { id: 'm3-1', text: 'Please upload verification proof for your business account registration.', sender: 'them', time: '4 days ago' },
        { id: 'm3-2', text: 'Uploaded verification certificate.', sender: 'me', time: '4 days ago' },
        { id: 'm3-3', text: 'Your identity document check passed successfully.', sender: 'them', time: '3 days ago' }
      ]
    }
  ]);

  const [activeConvId, setActiveConvId] = useState('c1');
  const [typedMessage, setTypedMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [emojiOpen, setEmojiOpen] = useState(false);
  const messagesEndRef = useRef(null);

  const activeConv = conversations.find((c) => c.id === activeConvId);

  const { socket, onlineUsers } = useSocket();

  useEffect(() => {
    setConversations(prev => prev.map(c => {
      const isUserOnline = onlineUsers.some(u => u.role === c.role);
      return {
        ...c,
        online: isUserOnline
      };
    }));
  }, [onlineUsers]);

  useEffect(() => {
    if (!socket || !activeConvId) return;

    socket.emit('joinRoom', { roomId: activeConvId });

    socket.on('message_received', (msg) => {
      console.log('Socket chat message received:', msg);
      setConversations(prev => prev.map(c => {
        if (c.id === msg.chat) {
          const mappedMsg = {
            id: msg._id,
            text: msg.text,
            sender: msg.sender._id === socket.id ? 'me' : 'them',
            time: new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };
          if (c.messages.some(m => m.id === mappedMsg.id)) return c;
          return {
            ...c,
            lastMessage: msg.text,
            time: 'Just now',
            messages: [...c.messages, mappedMsg]
          };
        }
        return c;
      }));
    });

    socket.on('typing', ({ chatId, isTyping: typingFlag }) => {
      if (chatId === activeConvId) {
        setIsTyping(typingFlag);
      }
    });

    return () => {
      socket.emit('leaveRoom', { roomId: activeConvId });
      socket.off('message_received');
      socket.off('typing');
    };
  }, [socket, activeConvId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConv?.messages, isTyping]);

  const handleTypedMessageChange = (e) => {
    const val = e.target.value;
    setTypedMessage(val);
    if (!socket) return;
    if (val.trim()) {
      socket.emit('typing', { chatId: activeConvId, userId: initialRole });
    } else {
      socket.emit('stopTyping', { chatId: activeConvId, userId: initialRole });
    }
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!typedMessage.trim() || !activeConv) return;

    if (socket) {
      socket.emit('stopTyping', { chatId: activeConvId, userId: initialRole });
      socket.emit('newMessage', {
        chatId: activeConvId,
        senderId: socket.id,
        recipientId: activeConv.role,
        text: typedMessage
      });
    } else {
      const newMsg = {
        id: `msg-${Date.now()}`,
        text: typedMessage,
        sender: 'me',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setConversations((prev) =>
        prev.map((c) =>
          c.id === activeConvId
            ? {
                ...c,
                lastMessage: typedMessage,
                time: 'Just now',
                messages: [...c.messages, newMsg]
              }
            : c
        )
      );
    }

    setTypedMessage('');
  };

  const filteredConvs = conversations.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.lastMessage.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const insertEmoji = (emoji) => {
    setTypedMessage((prev) => prev + emoji);
    setEmojiOpen(false);
  };

  return (
    <div className="flex bg-white border border-secondary-200/60 rounded-3xl overflow-hidden h-[540px] shadow-lg">
      
      {/* Conversations list panel (Left) */}
      <div className="w-80 border-r border-secondary-100 flex flex-col h-full bg-secondary-50/20">
        
        {/* Search */}
        <div className="p-4 border-b border-secondary-150/60">
          <div className="relative">
            <span className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-secondary-400">
              <FaSearch size={12} />
            </span>
            <input
              type="text"
              placeholder="Search chat list..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs font-semibold rounded-xl bg-white border border-secondary-200 focus:outline-none focus-ring text-secondary-800"
            />
          </div>
        </div>

        {/* Contacts Lists */}
        <div className="flex-1 overflow-y-auto divide-y divide-secondary-100/50">
          {filteredConvs.length === 0 ? (
            <p className="text-center text-xs text-secondary-400 py-6 font-semibold">No chats found</p>
          ) : (
            filteredConvs.map((conv) => {
              const isSelected = conv.id === activeConvId;
              return (
                <div
                  key={conv.id}
                  onClick={() => {
                    setActiveConvId(conv.id);
                    // Mark as read in UI
                    setConversations(prev => prev.map(c => c.id === conv.id ? { ...c, unread: 0 } : c));
                  }}
                  className={`p-4 flex gap-3 cursor-pointer transition-colors text-left hover:bg-secondary-50/50 ${
                    isSelected ? 'bg-primary-50/30 border-l-4 border-primary-500' : ''
                  }`}
                >
                  <div className="relative shrink-0">
                    <div className="h-10 w-10 rounded-xl bg-secondary-100 text-secondary-700 flex items-center justify-center font-display font-black text-xs border border-secondary-200">
                      {conv.avatar}
                    </div>
                    {conv.online && (
                      <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 bg-emerald-500 rounded-full border-2 border-white" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex justify-between items-center">
                      <h4 className={`text-xs font-display truncate ${conv.unread > 0 ? 'text-secondary-800 font-extrabold' : 'text-secondary-700 font-bold'}`}>
                        {conv.name}
                      </h4>
                      <span className="text-[9px] text-secondary-400 font-semibold shrink-0">{conv.time}</span>
                    </div>
                    <p className={`text-[11px] truncate ${conv.unread > 0 ? 'text-secondary-800 font-bold' : 'text-secondary-400 font-medium'}`}>
                      {conv.lastMessage}
                    </p>
                  </div>

                  {conv.unread > 0 && (
                    <span className="h-2.5 w-2.5 rounded-full bg-primary-500 shrink-0 self-center animate-pulse" />
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Chat Messages Panel (Right) */}
      <div className="flex-1 flex flex-col h-full bg-white">
        {activeConv ? (
          <>
            {/* Header info */}
            <div className="px-6 py-4 border-b border-secondary-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-primary-100 text-primary-700 font-display font-black text-xs flex items-center justify-center border border-primary-200/50">
                  {activeConv.avatar}
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-secondary-800 font-display">{activeConv.name}</h4>
                  <p className="text-[10px] text-secondary-400 font-semibold flex items-center gap-1 mt-0.5">
                    <FaCircle className={activeConv.online ? 'text-emerald-500' : 'text-secondary-300'} size={6} />
                    {activeConv.online ? 'Online' : 'Offline'}
                  </p>
                </div>
              </div>
            </div>

            {/* Messages box */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-secondary-50/20">
              {activeConv.messages.map((msg) => {
                const isMe = msg.sender === 'me';
                return (
                  <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[70%] rounded-2xl px-4 py-2.5 text-xs shadow-xs ${isMe ? 'bg-primary-500 text-neutral-dark rounded-br-none font-semibold' : 'bg-white border border-secondary-200/60 text-secondary-700 rounded-bl-none font-medium'}`}>
                      <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                      <span className={`text-[8px] block mt-1 text-right ${isMe ? 'text-neutral-dark/60 font-bold' : 'text-secondary-400 font-semibold'}`}>
                        {msg.time}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-secondary-200/60 rounded-2xl rounded-bl-none px-4 py-3 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 bg-secondary-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="h-1.5 w-1.5 bg-secondary-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="h-1.5 w-1.5 bg-secondary-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input bar panel */}
            <div className="p-4 border-t border-secondary-100 relative">
              
              {/* Emoji panel toggle box */}
              {emojiOpen && (
                <div className="absolute bottom-16 left-4 bg-white border border-secondary-200 shadow-xl rounded-2xl p-2.5 flex gap-2 z-50 animate-in fade-in slide-in-from-bottom-2 duration-150">
                  {['👍', '🚗', '🙏', '🔧', '⭐', '❤️', '😊'].map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => insertEmoji(emoji)}
                      className="text-lg hover:scale-125 transition-transform cursor-pointer"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              )}

              <form onSubmit={handleSendMessage} className="flex gap-2.5 items-center">
                
                {/* File Attachment UI button */}
                <button
                  type="button"
                  onClick={() => alert('Mock File Attachment trigger: Select PDF invoice or photo image to upload.')}
                  title="Attach Documents"
                  className="p-2.5 bg-secondary-50 text-secondary-500 hover:text-secondary-700 hover:bg-secondary-100 rounded-xl cursor-pointer transition-colors"
                >
                  <FaPaperclip size={14} />
                </button>

                {/* Emoji button */}
                <button
                  type="button"
                  onClick={() => setEmojiOpen(!emojiOpen)}
                  title="Emoji popover"
                  className="p-2.5 bg-secondary-50 text-secondary-500 hover:text-secondary-700 hover:bg-secondary-100 rounded-xl cursor-pointer transition-colors"
                >
                  <FaSmile size={14} />
                </button>

                {/* Input Text */}
                <input
                  type="text"
                  placeholder="Type your message here..."
                  value={typedMessage}
                  onChange={handleTypedMessageChange}
                  className="flex-1 rounded-xl px-4 py-2 bg-secondary-50 border border-secondary-200 focus:outline-none focus-ring text-xs text-secondary-800"
                />

                <Button type="submit" variant="primary" className="p-2.5 rounded-xl shrink-0" icon={FaPaperPlane} />
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-secondary-400">
            <FaUserCircle size={48} className="text-secondary-200 mb-2" />
            <p className="text-xs font-semibold">Select a conversation thread to initiate support chat.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatSystem;
