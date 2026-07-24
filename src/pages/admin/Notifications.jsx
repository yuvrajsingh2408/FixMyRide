import React from 'react';
import { useAdmin } from '../../context/AdminContext';
import NotificationCenter from '../../components/shared/NotificationCenter';

const Notifications = () => {
  const { notifications, markAsRead, markAllAsRead, deleteNotification } = useAdmin();

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col gap-1.5 text-left">
        <h1 className="font-display font-black text-secondary-800 text-3xl">Inbox Alerts</h1>
        <p className="text-secondary-500 text-sm">Review platform warnings, security logs, or registration verification documents checklists.</p>
      </div>

      {/* Shared Notification Center integration */}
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
