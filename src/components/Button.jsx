import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Button Component
 * Features micro-animations, loading spinner, and flexible sizing/variants.
 */
const Button = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary', // 'primary', 'secondary', 'danger', 'outline'
  size = 'md',        // 'sm', 'md', 'lg'
  isLoading = false,
  disabled = false,
  className = '',
  icon: Icon,
  iconPosition = 'left',
  ...props
}) => {
  // Styles based on variants
  const baseStyles = 'inline-flex items-center justify-center font-display font-semibold transition-colors focus:outline-none focus-ring rounded-xl cursor-pointer';
  
  const variants = {
    primary: 'bg-primary-500 hover:bg-primary-600 text-neutral-dark border border-transparent shadow-sm shadow-primary-500/10 active:scale-[0.98]',
    secondary: 'bg-secondary-800 hover:bg-secondary-900 text-white border border-transparent active:scale-[0.98]',
    danger: 'bg-red-600 hover:bg-red-700 text-white border border-transparent active:scale-[0.98]',
    outline: 'bg-transparent hover:bg-secondary-100 text-secondary-800 border border-secondary-300 active:scale-[0.98]'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3.5 text-base'
  };

  const isDisabled = disabled || isLoading;

  return (
    <motion.button
      whileHover={isDisabled ? {} : { scale: 1.02 }}
      whileTap={isDisabled ? {} : { scale: 0.98 }}
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      className={`
        ${baseStyles}
        ${variants[variant]}
        ${sizes[size]}
        ${isDisabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}
        ${className}
      `}
      {...props}
    >
      {isLoading && (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}

      {!isLoading && Icon && iconPosition === 'left' && (
        <span className="mr-2 inline-flex items-center"><Icon size={size === 'sm' ? 14 : size === 'lg' ? 20 : 17} /></span>
      )}

      <span>{children}</span>

      {!isLoading && Icon && iconPosition === 'right' && (
        <span className="ml-2 inline-flex items-center"><Icon size={size === 'sm' ? 14 : size === 'lg' ? 20 : 17} /></span>
      )}
    </motion.button>
  );
};

export default Button;
