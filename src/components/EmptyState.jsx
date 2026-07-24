import React from 'react';
import Button from './Button';

/**
 * Reusable Empty State view with crisp vector illustrations
 */
const EmptyState = ({ title, description, actionText, onAction, icon: Icon }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-white border border-secondary-200/50 rounded-2xl shadow-sm max-w-lg mx-auto my-6">
      {/* SVG Illustration */}
      <div className="h-28 w-28 text-secondary-300 mb-5 flex items-center justify-center bg-secondary-50 rounded-full border border-secondary-100">
        {Icon ? (
          <Icon size={48} className="text-secondary-400" />
        ) : (
          <svg className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        )}
      </div>

      <h3 className="font-display font-black text-secondary-800 text-lg mb-1.5">{title}</h3>
      <p className="text-secondary-500 text-sm max-w-sm mb-6 leading-relaxed">{description}</p>

      {actionText && onAction && (
        <Button onClick={onAction} variant="primary" size="md">
          {actionText}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
