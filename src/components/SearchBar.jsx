import React from 'react';
import { FaSearch, FaTimes } from 'react-icons/fa';

/**
 * Reusable Search Bar component
 */
const SearchBar = ({ value, onChange, placeholder = 'Search...', className = '' }) => {
  return (
    <div className={`relative w-full ${className}`}>
      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-secondary-400">
        <FaSearch size={14} />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl py-2 px-10 bg-white border border-secondary-200 text-sm text-secondary-800 focus:outline-none focus-ring hover:border-secondary-300 transition-all"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute inset-y-0 right-0 pr-3 flex items-center text-secondary-400 hover:text-secondary-600 focus:outline-none"
        >
          <FaTimes size={14} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
