import React from 'react';
import { FaExclamationTriangle, FaCheckCircle } from 'react-icons/fa';

/**
 * Reusable Validation Banner for Forms
 */
const ValidationMessage = ({ message, type = 'error', className = '' }) => {
  if (!message) return null;

  const isError = type === 'error';

  return (
    <div
      role="alert"
      className={`
        flex items-start gap-3 p-3.5 rounded-xl border text-xs leading-relaxed
        ${isError
          ? 'bg-red-50 border-red-200 text-red-700'
          : 'bg-emerald-50 border-emerald-200 text-emerald-700'
        }
        ${className}
      `}
    >
      <span className="shrink-0 mt-0.5">
        {isError ? <FaExclamationTriangle size={14} /> : <FaCheckCircle size={14} />}
      </span>
      <span>{message}</span>
    </div>
  );
};

export default ValidationMessage;
