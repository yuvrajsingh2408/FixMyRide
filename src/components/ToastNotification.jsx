import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheckCircle, FaExclamationCircle, FaTimes } from 'react-icons/fa';

/**
 * Reusable Toast Alert Notification
 */
const ToastNotification = ({
  show,
  message,
  type = 'success',
  onClose,
  duration = 4000
}) => {
  useEffect(() => {
    if (show && onClose) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [show, duration, onClose]);

  const isSuccess = type === 'success';

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -15, scale: 0.95 }}
          className="fixed top-6 right-6 z-55 max-w-sm w-full bg-white border border-secondary-200 shadow-2xl rounded-2xl p-4 flex gap-3.5 items-start"
        >
          {/* Status Indicator Icon */}
          <span className={`shrink-0 mt-0.5 ${isSuccess ? 'text-emerald-500' : 'text-red-500'}`}>
            {isSuccess ? <FaCheckCircle size={18} /> : <FaExclamationCircle size={18} />}
          </span>

          {/* Description Content */}
          <div className="flex-1">
            <p className="text-xs font-bold text-secondary-800 uppercase tracking-wider font-display">
              {isSuccess ? 'Success' : 'Alert'}
            </p>
            <p className="text-xs text-secondary-500 leading-normal mt-0.5">
              {message}
            </p>
          </div>

          {/* Close Action Trigger */}
          <button
            onClick={onClose}
            className="text-secondary-400 hover:text-secondary-700 cursor-pointer focus:outline-none"
          >
            <FaTimes size={14} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ToastNotification;
