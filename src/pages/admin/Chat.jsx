import React from 'react';
import ChatSystem from '../../components/shared/ChatSystem';

const Chat = () => {
  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col gap-1.5 text-left">
        <h1 className="font-display font-black text-secondary-800 text-3xl">Console Chat</h1>
        <p className="text-secondary-500 text-sm">Communicate with active field mechanics or registered platform customers directly.</p>
      </div>

      {/* Shared Chat system integration */}
      <ChatSystem initialRole="Admin" />
    </div>
  );
};

export default Chat;
