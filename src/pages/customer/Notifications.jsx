import React from 'react';
import { useCustomer } from '../../context/CustomerContext';
import NotificationCenter from '../../components/shared/NotificationCenter';

const Notifications = () => {
  const { notifications, markAsRead, markAllAsRead, deleteNotification } = useCustomer();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1.5">
        <h1 className="font-display font-black text-secondary-800 text-3xl">Inbox Notifications</h1>
        <p className="text-secondary-500 text-sm">Stay up to date with mechanic statuses, system alerts, and promo values.</p>
      </div>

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
