import React, { useState } from 'react';
import { FaEye, FaEyeSlash, FaLock } from 'react-icons/fa';

/**
 * Reusable PasswordInput with Show/Hide toggle
 */
const PasswordInput = ({
  label = 'Password',
  id = 'password',
  placeholder = 'Enter password',
  value,
  onChange,
  error = '',
  required = false,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex flex-col w-full gap-1.5">
      {label && (
        <label
          htmlFor={id}
          className="text-xs font-semibold text-secondary-755 tracking-wide font-display"
        >
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}

      <div className="relative w-full">
        {/* Leading Lock Icon */}
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-secondary-400">
          <FaLock size={15} />
        </div>

        <input
          id={id}
          type={showPassword ? 'text' : 'password'}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          className={`
            w-full rounded-xl py-2.5 pl-11 pr-11 bg-white border text-sm text-secondary-800 transition-all focus:outline-none focus-ring
            ${error
              ? 'border-red-500 ring-red-205'
              : 'border-secondary-200 hover:border-secondary-300 focus:border-primary-500'
            }
          `}
          {...props}
        />

        {/* Trailing Show/Hide Eye Toggle */}
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-secondary-450 hover:text-secondary-700 cursor-pointer focus:outline-none"
        >
          {showPassword ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
        </button>
      </div>

      {error && <p className="text-xs text-red-500 font-medium mt-0.5">{error}</p>}
    </div>
  );
};

export default PasswordInput;
