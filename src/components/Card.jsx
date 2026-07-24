import React from 'react';

/**
 * Reusable Card Component
 * Provides structured container blocks with options for headers, footers, hover states, and animations.
 */
const Card = ({
  children,
  title,
  subtitle,
  headerActions,
  footer,
  className = '',
  onClick,
  hoverable = false,
  ...props
}) => {
  const isClickable = !!onClick;
  
  return (
    <div
      onClick={onClick}
      className={`
        bg-white rounded-2xl border border-secondary-200/60 overflow-hidden shadow-sm transition-all duration-300
        ${hoverable || isClickable ? 'hover:shadow-md hover:border-secondary-300/80 cursor-pointer hover:-translate-y-0.5' : ''}
        ${className}
      `}
      {...props}
    >
      {/* Card Header */}
      {(title || subtitle || headerActions) && (
        <div className="px-6 py-4 border-b border-secondary-100 flex items-center justify-between gap-4">
          <div>
            {title && <h3 className="font-display font-bold text-secondary-800 text-base">{title}</h3>}
            {subtitle && <p className="text-xs text-secondary-500 mt-0.5">{subtitle}</p>}
          </div>
          {headerActions && <div className="flex items-center gap-2">{headerActions}</div>}
        </div>
      )}

      {/* Card Body */}
      <div className="px-6 py-5">
        {children}
      </div>

      {/* Card Footer */}
      {footer && (
        <div className="px-6 py-4 bg-secondary-50/50 border-t border-secondary-100/60">
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;
