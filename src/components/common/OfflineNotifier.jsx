import React, { useState, useEffect } from 'react';

const OfflineNotifier = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex items-center bg-red-600 border border-red-500 text-white px-5 py-3 rounded-xl shadow-2xl animate-bounce"
      role="alert"
      aria-live="assertive"
    >
      <div className="flex items-center space-x-3">
        <svg
          className="w-5 h-5 animate-pulse"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M18.364 5.636a9 9 0 010 12.728m0-12.728L5.636 18.364m12.728-12.728L5.636 5.636m12.728 12.728a9 9 0 01-12.728 0m0 0L18.364 5.636"
          />
        </svg>
        <div>
          <p className="font-semibold text-sm">Offline Mode Detected</p>
          <p className="text-xs text-red-100">Live operational features are temporarily paused.</p>
        </div>
      </div>
    </div>
  );
};

export default OfflineNotifier;
