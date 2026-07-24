import React, { useState } from 'react';
import { FaCheckCircle, FaTrashAlt, FaBell, FaInfoCircle, FaWrench, FaTags, FaExclamationTriangle, FaCreditCard, FaLock } from 'react-icons/fa';
import Button from '../Button';
import EmptyState from '../EmptyState';
import SkeletonLoader from '../SkeletonLoader';

/**
 * Reusable Notification Center component shared across portals
 */
const NotificationCenter = ({
  notifications = [],
  markAsRead,
  markAllAsRead,
  deleteNotification,
  isLoading = false
}) => {
  const [activeTab, setActiveTab] = useState('All');

  const categories = ['All', 'Booking', 'Payment', 'Service Update', 'Reminder', 'System', 'Promotion'];

  // Filter based on tab
  const filteredNotifications = notifications.filter(
    (n) => activeTab === 'All' || n.category === activeTab
  );

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Booking':
        return <FaWrench className="text-blue-500" size={16} />;
      case 'Payment':
        return <FaCreditCard className="text-emerald-500" size={16} />;
      case 'Reminder':
        return <FaExclamationTriangle className="text-amber-500" size={16} />;
      case 'System':
        return <FaLock className="text-purple-500" size={16} />;
      case 'Promotion':
      case 'Offers':
        return <FaTags className="text-rose-500" size={16} />;
      case 'Service Update':
      default:
        return <FaInfoCircle className="text-indigo-500" size={16} />;
    }
  };

  const getUnreadCount = (cat) => {
    return notifications.filter((n) => !n.read && (cat === 'All' || n.category === cat)).length;
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-10 bg-secondary-100 rounded-xl animate-pulse w-full max-w-md" />
        <SkeletonLoader type="details" count={3} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Action Header */}
      {getUnreadCount('All') > 0 && markAllAsRead && (
        <div className="flex justify-end">
          <Button
            variant="outline"
            size="sm"
            onClick={markAllAsRead}
            icon={FaCheckCircle}
            className="text-xs py-2 bg-white"
          >
            Mark all read
          </Button>
        </div>
      )}

      {/* Tabs list */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => {
          const unreadCount = getUnreadCount(cat);
          const isSelected = activeTab === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 text-xs font-bold font-display rounded-xl border transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                isSelected
                  ? 'bg-primary-500 text-neutral-dark border-transparent shadow-sm'
                  : 'bg-white hover:bg-secondary-50 text-secondary-600 border-secondary-200'
              }`}
            >
              <span>{cat}</span>
              {unreadCount > 0 && (
                <span
                  className={`text-[9px] px-1.5 py-0.5 rounded-full font-black ${
                    isSelected ? 'bg-neutral-dark text-white' : 'bg-red-500 text-white animate-pulse'
                  }`}
                >
                  {unreadCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Main List */}
      {filteredNotifications.length === 0 ? (
        <EmptyState
          title={`No ${activeTab === 'All' ? '' : activeTab + ' '}Notifications`}
          description="Everything is quiet here. When alerts are dispatched, they will appear in this center tab."
          icon={FaBell}
        />
      ) : (
        <div className="space-y-3">
          {filteredNotifications.map((notif) => (
            <div
              key={notif.id}
              className={`p-5 rounded-2xl border transition-all flex justify-between items-start gap-4 ${
                notif.read
                  ? 'bg-white/80 border-secondary-150'
                  : 'bg-white border-primary-100 shadow-xs shadow-primary-500/5 ring-1 ring-primary-100/50'
              }`}
            >
              <div className="flex gap-4">
                <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${notif.read ? 'bg-secondary-50 text-secondary-400' : 'bg-primary-50 text-primary-600'}`}>
                  {getCategoryIcon(notif.category)}
                </div>
                
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className={`text-sm font-display leading-tight ${notif.read ? 'text-secondary-600 font-bold' : 'text-secondary-800 font-extrabold'}`}>
                      {notif.title}
                    </h4>
                    <span className="text-[10px] text-secondary-400 font-semibold">{notif.date || 'Just now'}</span>
                  </div>
                  <p className="text-xs text-secondary-500 font-medium leading-relaxed max-w-2xl">{notif.message}</p>
                  
                  <div className="pt-1 flex gap-2">
                    <span className="text-[9px] font-bold text-secondary-400 uppercase tracking-widest bg-secondary-100 px-2 py-0.5 rounded-md">
                      {notif.category}
                    </span>
                    {!notif.read && (
                      <span className="text-[9px] font-bold text-primary-500 uppercase tracking-widest bg-primary-50 px-2 py-0.5 rounded-md">
                        Unread
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-1">
                {!notif.read && markAsRead && (
                  <button
                    onClick={() => markAsRead(notif.id)}
                    title="Mark as Read"
                    className="p-2 text-secondary-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all cursor-pointer"
                  >
                    <FaCheckCircle size={14} />
                  </button>
                )}
                {deleteNotification && (
                  <button
                    onClick={() => deleteNotification(notif.id)}
                    title="Delete Alert"
                    className="p-2 text-secondary-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all cursor-pointer"
                  >
                    <FaTrashAlt size={14} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationCenter;
