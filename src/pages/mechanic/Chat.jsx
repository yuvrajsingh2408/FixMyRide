import React from 'react';
import ChatSystem from '../../components/shared/ChatSystem';

const Chat = () => {
  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col gap-1.5 text-left">
        <h1 className="font-display font-black text-secondary-800 text-3xl">Specialist Chat Room</h1>
        <p className="text-secondary-500 text-sm">Coordinate rescue arrivals with active clients or file queries to admin support desks.</p>
      </div>

      {/* Shared Chat module integration */}
      <ChatSystem initialRole="Mechanic" />
    </div>
  );
};

export default Chat;
