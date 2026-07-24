import React from 'react';
import { useMechanic } from '../../context/MechanicContext';
import NotificationCenter from '../../components/shared/NotificationCenter';

const Notifications = () => {
  const { notifications, markAsRead, markAllAsRead, deleteNotification } = useMechanic();

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col gap-1.5 text-left">
        <h1 className="font-display font-black text-secondary-800 text-3xl">Inbox Notifications</h1>
        <p className="text-secondary-500 text-sm">Stay up to date with billing reports, platform news, and emergency dispatches.</p>
      </div>

      {/* Shared Notification center integration */}
      <NotificationCenter
        notifications={notifications}
        markAsRead={markAsRead}
        markAllAsRead={markAllAsRead}
        deleteNotification={deleteNotification}
      />
    </div>
  );
};

export default Notifications;
