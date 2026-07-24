import React from 'react';

/**
 * Reusable Status Badge Component
 */
const StatusBadge = ({ status }) => {
  const getBadgeStyle = (str) => {
    const s = str?.toLowerCase() || '';
    switch (s) {
      // Completed & Active Tiers
      case 'completed':
      case 'paid':
      case 'active':
      case 'online':
      case 'approved':
        return 'bg-emerald-50 text-emerald-700 border border-emerald-200/60';
      
      // Progress Tiers
      case 'request sent':
      case 'pending':
        return 'bg-amber-50 text-amber-700 border border-amber-200/60';
      case 'accepted':
      case 'busy':
        return 'bg-blue-50 text-blue-700 border border-blue-200/60';
      case 'mechanic on the way':
        return 'bg-indigo-50 text-indigo-700 border border-indigo-200/60';
      case 'arrived':
      case 'service started':
        return 'bg-teal-50 text-teal-700 border border-teal-200/60';
      
      // Cancelled & Failed Tiers
      case 'cancelled':
      case 'failed':
      case 'expired':
      case 'offline':
        return 'bg-rose-50 text-rose-700 border border-rose-200/60';
      
      default:
        return 'bg-secondary-50 text-secondary-600 border border-secondary-200/60';
    }
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold font-display ${getBadgeStyle(status)}`}>
      {status}
    </span>
  );
};

export default StatusBadge;
