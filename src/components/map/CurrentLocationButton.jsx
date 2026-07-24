import React, { useState } from 'react';
import { FaLocationArrow } from 'react-icons/fa';

export const CurrentLocationButton = ({ onLocationDetect }) => {
  const [loading, setLoading] = useState(false);

  const handleGetCurrentLocation = () => {
    setLoading(true);
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          address: 'Detected Current Location'
        };
        onLocationDetect(coords);
        setLoading(false);
      },
      (error) => {
        console.warn('Geolocation access failed:', error);
        const fallback = {
          lat: 25.7617,
          lng: -80.1918,
          address: 'Default Location (Miami, FL)'
        };
        onLocationDetect(fallback);
        setLoading(false);
      }
    );
  };

  return (
    <button
      type="button"
      onClick={handleGetCurrentLocation}
      disabled={loading}
      className="p-3 bg-primary-500 text-neutral-dark hover:bg-primary-650 transition-colors rounded-2xl flex items-center justify-center shadow-lg font-bold text-xs cursor-pointer gap-2 disabled:opacity-50"
    >
      <FaLocationArrow size={12} className={loading ? 'animate-spin' : ''} />
      <span>{loading ? 'Locating...' : 'Current Location'}</span>
    </button>
  );
};
