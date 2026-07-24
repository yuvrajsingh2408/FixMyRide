import React from 'react';

/**
 * Reusable Divider line with centered text
 */
const Divider = ({ text = 'or', className = '' }) => {
  return (
    <div className={`relative flex items-center justify-center my-5 w-full ${className}`}>
      {/* Horizontal Line background */}
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-secondary-200" />
      </div>
      
      {/* Label Text wrapper */}
      <span className="relative px-3.5 bg-white text-xs font-bold text-secondary-400 uppercase tracking-widest font-display">
        {text}
      </span>
    </div>
  );
};

export default Divider;
