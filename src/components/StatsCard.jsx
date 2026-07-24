import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Stats Card for Dashboard Statistics
 */
const StatsCard = ({ title, value, trend, trendDirection = 'up', icon: Icon, className = '' }) => {
  const isUp = trendDirection === 'up';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`bg-white rounded-2xl border border-secondary-200/60 p-6 shadow-sm flex items-center justify-between gap-4 hover:shadow-md transition-shadow ${className}`}
    >
      <div className="space-y-1.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-secondary-400 font-display">
          {title}
        </p>
        <h3 className="text-3xl font-black text-secondary-800 font-display tracking-tight">
          {value}
        </h3>
        {trend && (
          <div className="flex items-center gap-1.5 mt-1">
            <span
              className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                isUp ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-red-50 text-red-600 border border-red-100'
              }`}
            >
              {isUp ? '↑' : '↓'} {trend}
            </span>
            <span className="text-[10px] font-semibold text-secondary-400">vs last month</span>
          </div>
        )}
      </div>

      {Icon && (
        <div className="h-12 w-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center border border-primary-100/40">
          <Icon size={22} />
        </div>
      )}
    </motion.div>
  );
};

export default StatsCard;
