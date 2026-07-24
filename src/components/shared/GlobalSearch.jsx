import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaTimes, FaCar, FaWrench, FaHistory, FaBell, FaArrowRight } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Reusable Global Search Modal Trigger Overlay
 */
const GlobalSearch = ({ isOpen, onClose, datasets = {} }) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState({
    vehicles: [],
    mechanics: [],
    bookings: [],
    notifications: []
  });

  // Hotkeys listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Perform search matching
  useEffect(() => {
    if (!query.trim()) {
      setResults({ vehicles: [], mechanics: [], bookings: [], notifications: [] });
      return;
    }

    const q = query.toLowerCase();

    // Match vehicles
    const matchedVehicles = (datasets.vehicles || []).filter(
      (v) =>
        v.brand.toLowerCase().includes(q) ||
        v.model.toLowerCase().includes(q) ||
        v.registrationNumber.toLowerCase().includes(q)
    );

    // Match mechanics
    const matchedMechanics = (datasets.mechanics || []).filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        (m.company && m.company.toLowerCase().includes(q)) ||
        (m.specialties && m.specialties.some((s) => s.toLowerCase().includes(q)))
    );

    // Match bookings
    const matchedBookings = (datasets.bookings || []).filter(
      (b) =>
        b.id.toLowerCase().includes(q) ||
        b.serviceType.toLowerCase().includes(q) ||
        b.status.toLowerCase().includes(q)
    );

    // Match notifications
    const matchedNotifs = (datasets.notifications || []).filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.message.toLowerCase().includes(q) ||
        n.category.toLowerCase().includes(q)
    );

    setResults({
      vehicles: matchedVehicles,
      mechanics: matchedMechanics,
      bookings: matchedBookings,
      notifications: matchedNotifs
    });
  }, [query, datasets]);

  const handleNavigate = (path) => {
    onClose();
    setQuery('');
    navigate(path);
  };

  const hasResults =
    results.vehicles.length > 0 ||
    results.mechanics.length > 0 ||
    results.bookings.length > 0 ||
    results.notifications.length > 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[10vh]">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-secondary-900/60 backdrop-blur-xs"
          />

          {/* Search Box Card */}
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ type: 'spring', duration: 0.35 }}
            className="relative bg-white rounded-3xl border border-secondary-200 shadow-2xl max-w-2xl w-full overflow-hidden z-10 flex flex-col max-h-[75vh]"
          >
            {/* Input Bar */}
            <div className="flex items-center justify-between border-b border-secondary-100 px-6 py-4">
              <div className="flex items-center gap-3 flex-1">
                <FaSearch className="text-secondary-400 shrink-0" size={16} />
                <input
                  type="text"
                  placeholder="Global Search (vehicles, mechanics, booking logs, notifications)..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full text-sm font-semibold focus:outline-none text-secondary-800"
                  autoFocus
                />
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-secondary-400 hover:text-secondary-700 hover:bg-secondary-50 cursor-pointer"
              >
                <FaTimes size={14} />
              </button>
            </div>

            {/* Search Results list */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {!query.trim() ? (
                <div className="text-center py-6 text-secondary-400 text-xs font-semibold">
                  Type something to search across your FixMyRide portal.
                </div>
              ) : !hasResults ? (
                <div className="text-center py-6 text-secondary-400 text-xs font-semibold">
                  No matching results found for "{query}".
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Vehicles block */}
                  {results.vehicles.length > 0 && (
                    <div className="space-y-1.5 text-left">
                      <h5 className="text-[10px] font-bold text-secondary-400 uppercase tracking-widest font-display flex items-center gap-1">
                        <FaCar /> Registered Garage
                      </h5>
                      <div className="space-y-1">
                        {results.vehicles.map((v) => (
                          <div
                            key={v.id}
                            onClick={() => handleNavigate('/customer/vehicles')}
                            className="p-3 bg-secondary-50 hover:bg-primary-50 hover:text-primary-600 rounded-xl flex items-center justify-between cursor-pointer transition-colors group"
                          >
                            <div>
                              <p className="text-xs font-bold text-secondary-800 group-hover:text-primary-600">
                                {v.brand} {v.model}
                              </p>
                              <p className="text-[10px] text-secondary-400 font-semibold">{v.registrationNumber} • {v.fuelType}</p>
                            </div>
                            <FaArrowRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Mechanics block */}
                  {results.mechanics.length > 0 && (
                    <div className="space-y-1.5 text-left pt-2">
                      <h5 className="text-[10px] font-bold text-secondary-400 uppercase tracking-widest font-display flex items-center gap-1">
                        <FaWrench /> Responders Near You
                      </h5>
                      <div className="space-y-1">
                        {results.mechanics.map((m) => (
                          <div
                            key={m.name}
                            onClick={() => handleNavigate('/customer/request')}
                            className="p-3 bg-secondary-50 hover:bg-primary-50 hover:text-primary-600 rounded-xl flex items-center justify-between cursor-pointer transition-colors group"
                          >
                            <div>
                              <p className="text-xs font-bold text-secondary-800 group-hover:text-primary-600">{m.name}</p>
                              <p className="text-[10px] text-secondary-400 font-semibold">
                                {m.company} • {m.distance} away ({m.eta} arrival)
                              </p>
                            </div>
                            <FaArrowRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Bookings / Service logs block */}
                  {results.bookings.length > 0 && (
                    <div className="space-y-1.5 text-left pt-2">
                      <h5 className="text-[10px] font-bold text-secondary-400 uppercase tracking-widest font-display flex items-center gap-1">
                        <FaHistory /> Service Logs
                      </h5>
                      <div className="space-y-1">
                        {results.bookings.map((b) => (
                          <div
                            key={b.id}
                            onClick={() => handleNavigate('/customer/history')}
                            className="p-3 bg-secondary-50 hover:bg-primary-50 hover:text-primary-600 rounded-xl flex items-center justify-between cursor-pointer transition-colors group"
                          >
                            <div>
                              <p className="text-xs font-bold text-secondary-800 group-hover:text-primary-600">
                                {b.serviceType} (ID: {b.id})
                              </p>
                              <p className="text-[10px] text-secondary-400 font-semibold">
                                Vehicle: {b.vehicle} • Date: {b.date} • {b.status}
                              </p>
                            </div>
                            <FaArrowRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Notifications block */}
                  {results.notifications.length > 0 && (
                    <div className="space-y-1.5 text-left pt-2">
                      <h5 className="text-[10px] font-bold text-secondary-400 uppercase tracking-widest font-display flex items-center gap-1">
                        <FaBell /> Notifications
                      </h5>
                      <div className="space-y-1">
                        {results.notifications.map((n) => (
                          <div
                            key={n.id}
                            onClick={() => handleNavigate('/customer/notifications')}
                            className="p-3 bg-secondary-50 hover:bg-primary-50 hover:text-primary-600 rounded-xl flex items-center justify-between cursor-pointer transition-colors group"
                          >
                            <div>
                              <p className="text-xs font-bold text-secondary-800 group-hover:text-primary-600 truncate max-w-lg">
                                {n.title}
                              </p>
                              <p className="text-[10px] text-secondary-400 font-semibold">{n.category} • {n.date}</p>
                            </div>
                            <FaArrowRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default GlobalSearch;
