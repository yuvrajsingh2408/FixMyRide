import React from 'react';

/**
 * Reusable Form Header Typography
 */
const FormHeader = ({ title, subtitle, className = '' }) => {
  return (
    <div className={`flex flex-col gap-1.5 text-left mb-6 ${className}`}>
      <h2 className="font-display font-black text-secondary-900 text-2xl tracking-tight leading-none">
        {title}
      </h2>
      {subtitle && (
        <p className="text-xs sm:text-sm text-secondary-500 leading-normal">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default FormHeader;
