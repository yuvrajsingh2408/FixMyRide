import React from 'react';
import { FaFilter } from 'react-icons/fa';

/**
 * Reusable Filter Dropdown component
 */
const FilterDropdown = ({ options = [], value, onChange, label = '', className = '' }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {label && <span className="text-xs font-semibold text-secondary-500 font-display">{label}</span>}
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="appearance-none rounded-xl pl-8 pr-10 py-2 bg-white border border-secondary-200 text-xs font-bold text-secondary-700 cursor-pointer hover:border-secondary-300 focus:outline-none focus-ring transition-all"
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-secondary-400">
          <FaFilter size={10} />
        </div>
        <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-secondary-400">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default FilterDropdown;
