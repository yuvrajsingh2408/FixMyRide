import React from 'react';

/**
 * Reusable Loader/Spinner Component
 * Supports custom sizes, labeling, and full-page overlays.
 */
const Loader = ({
  size = 'md', // 'sm', 'md', 'lg'
  fullscreen = false,
  text = '',
  className = ''
}) => {
  const sizeClasses = {
    sm: 'h-6 w-6 border-2',
    md: 'h-10 w-10 border-3',
    lg: 'h-16 w-16 border-4'
  };

  const spinner = (
    <div className="flex flex-col items-center justify-center gap-3">
      <div
        className={`
          animate-spin rounded-full border-t-primary-500 border-r-transparent border-b-secondary-200 border-l-secondary-200
          ${sizeClasses[size]}
          ${className}
        `}
      />
      {text && (
        <span className="text-sm font-medium text-secondary-500 font-display animate-pulse">
          {text}
        </span>
      )}
    </div>
  );

  if (fullscreen) {
    return (
      <div className="fixed inset-0 z-50 bg-secondary-900/10 backdrop-blur-xs flex items-center justify-center">
        <div className="bg-white p-6 rounded-2xl shadow-xl border border-secondary-200/50">
          {spinner}
        </div>
      </div>
    );
  }

  return spinner;
};

export default Loader;
