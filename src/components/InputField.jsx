import React from 'react';

/**
 * Reusable InputField Component
 * Features styling for normal, focus, and error states, with support for leading icons.
 */
const InputField = ({
  label,
  id,
  type = 'text',
  placeholder = '',
  value,
  onChange,
  error = '',
  helperText = '',
  required = false,
  icon: Icon,
  className = '',
  ...props
}) => {
  return (
    <div className={`flex flex-col w-full gap-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={id}
          className="text-xs font-semibold text-secondary-700 tracking-wide font-display"
        >
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      
      <div className="relative w-full">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-secondary-400">
            <Icon size={18} />
          </div>
        )}
        
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          className={`
            w-full rounded-xl py-2.5 px-4 bg-white border text-sm text-secondary-800 transition-all focus:outline-none focus-ring
            ${Icon ? 'pl-11' : ''}
            ${error 
              ? 'border-red-500 ring-red-200' 
              : 'border-secondary-200 hover:border-secondary-300 focus:border-primary-500'
            }
          `}
          {...props}
        />
      </div>

      {error ? (
        <p className="text-xs text-red-500 font-medium mt-0.5">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-secondary-400 mt-0.5">{helperText}</p>
      ) : null}
    </div>
  );
};

export default InputField;
