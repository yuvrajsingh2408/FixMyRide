import React, { useState, useEffect } from 'react';
import { FaSearch, FaHistory } from 'react-icons/fa';

export const LocationSearch = ({ onLocationSelect, placeholder = 'Search location...' }) => {
  const [query, setQuery] = useState('');
  const [recents, setRecents] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('recent_searches');
    if (saved) {
      setRecents(JSON.parse(saved));
    }
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    const matchedCoords = {
      lat: 25.7617 + (Math.random() - 0.5) * 0.05,
      lng: -80.1918 + (Math.random() - 0.5) * 0.05,
      address: query
    };

    onLocationSelect(matchedCoords);

    const updated = [query, ...recents.filter(q => q !== query)].slice(0, 5);
    setRecents(updated);
    localStorage.setItem('recent_searches', JSON.stringify(updated));
    setDropdownOpen(false);
  };

  const handleRecentClick = (val) => {
    setQuery(val);
    const matchedCoords = {
      lat: 25.7617 + (Math.random() - 0.5) * 0.05,
      lng: -80.1918 + (Math.random() - 0.5) * 0.05,
      address: val
    };
    onLocationSelect(matchedCoords);
    setDropdownOpen(false);
  };

  return (
    <div className="relative w-full">
      <form onSubmit={handleSearchSubmit} className="relative">
        <span className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-secondary-400">
          <FaSearch size={12} />
        </span>
        <input
          type="text"
          placeholder={placeholder}
          value={query}
          onFocus={() => setDropdownOpen(true)}
          onBlur={() => setTimeout(() => setDropdownOpen(false), 200)}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-2xl pl-10 pr-4 py-3 bg-white border border-secondary-200/80 focus:outline-none focus-ring text-xs text-secondary-800 shadow-sm"
        />
      </form>

      {dropdownOpen && recents.length > 0 && (
        <div className="absolute top-14 left-0 right-0 bg-white border border-secondary-200 shadow-xl rounded-2xl p-2.5 z-55 animate-in fade-in slide-in-from-top-2 duration-150">
          <p className="text-[10px] font-bold text-secondary-400 px-2 py-1 uppercase tracking-wider flex items-center gap-1.5 border-b border-secondary-100">
            <FaHistory size={10} />
            <span>Recent Locations</span>
          </p>
          <div className="space-y-0.5 mt-1.5">
            {recents.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleRecentClick(item)}
                className="w-full text-left px-2 py-2 text-xs font-semibold text-secondary-600 hover:text-primary-600 hover:bg-secondary-50 rounded-xl cursor-pointer transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
