import React from 'react';
import ChatSystem from '../../components/shared/ChatSystem';

const Chat = () => {
  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col gap-1.5">
        <h1 className="font-display font-black text-secondary-800 text-3xl">Support Chat</h1>
        <p className="text-secondary-500 text-sm">
          Communicate with support agents, assigned dispatch mechanics, or admins directly.
        </p>
      </div>

      {/* Shared Chat System integration */}
      <ChatSystem initialRole="Customer" />
    </div>
  );
};

export default Chat;
