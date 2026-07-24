import React, { useState } from 'react';
import { MapContainer } from './MapContainer';
import { MapLegend } from './MapLegend';
import { FaGlobe, FaCompass, FaExclamationTriangle } from 'react-icons/fa';

export const AdminLiveMap = () => {
  const [selectedCity, setSelectedCity] = useState('Miami');

  const MiamiCenter = { lat: 25.7617, lng: -80.1918 };
  const NYCenter = { lat: 40.7128, lng: -74.0060 };

  const activeCityCenter = selectedCity === 'Miami' ? MiamiCenter : NYCenter;

  const markers = [
    { id: 'm1', lat: 25.7650, lng: -80.1950, title: 'Mike K. (Active Dispatch)', type: 'Mechanic', details: 'Replacing flat tyre at broad st.' },
    { id: 'm2', lat: 25.7590, lng: -80.1870, title: 'Jessica D. (Online)', type: 'Mechanic', details: 'Available for callouts' },
    { id: 'c1', lat: 25.7720, lng: -80.2010, title: 'David B. (Customer Request)', type: 'Customer', details: 'Lockout assistance needed' },
    { id: 'm3', lat: 40.7180, lng: -74.0100, title: 'Robert M. (Active Route)', type: 'Mechanic', details: 'Towing vehicle to service station' },
    { id: 'c2', lat: 40.7080, lng: -74.0020, title: 'Sarah C. (Customer Request)', type: 'Customer', details: 'Dead battery jumper request' }
  ].filter(m => {
    if (selectedCity === 'Miami') return m.lat < 30;
    return m.lat > 30;
  });

  const routes = selectedCity === 'Miami' ? [
    [
      { lat: 25.7650, lng: -80.1950 },
      { lat: 25.7720, lng: -80.2010 }
    ]
  ] : [
    [
      { lat: 40.7180, lng: -74.0100 },
      { lat: 40.7080, lng: -74.0020 }
    ]
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white border border-secondary-200/60 rounded-3xl p-5 shadow-sm">
        <div>
          <label className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider block mb-1">Select Activity Zone</label>
          <div className="flex gap-2">
            {['Miami', 'New York'].map(city => (
              <button
                key={city}
                type="button"
                onClick={() => setSelectedCity(city)}
                className={`px-4 py-2 font-display font-black text-xs rounded-xl border transition-all cursor-pointer ${
                  selectedCity === city
                    ? 'bg-primary-500 text-neutral-dark border-transparent shadow-sm'
                    : 'bg-white text-secondary-650 border-secondary-200 hover:bg-secondary-50'
                }`}
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-4">
          <div>
            <span className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider block mb-0.5">Online Responders</span>
            <span className="text-sm font-black text-secondary-800 flex items-center gap-1 font-display">
              <FaGlobe className="text-emerald-500" size={10} />
              {selectedCity === 'Miami' ? 2 : 1} Mechanics
            </span>
          </div>
          <div>
            <span className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider block mb-0.5">Active Dispatches</span>
            <span className="text-sm font-black text-secondary-800 flex items-center gap-1 font-display">
              <FaCompass className="text-primary-500 animate-spin" size={10} style={{ animationDuration: '4s' }} />
              1 Live Route
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 relative bg-secondary-900 border border-secondary-800 rounded-3xl overflow-hidden h-[420px] shadow-lg">
          <MapContainer
            center={activeCityCenter}
            zoom={13}
            markers={markers}
            routes={routes}
            theme="dark"
            className="w-full h-full"
          />
        </div>

        <div className="space-y-4">
          <div className="bg-white border border-secondary-200/60 rounded-3xl p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-black font-display text-secondary-850 uppercase tracking-wider flex items-center gap-2">
              <FaExclamationTriangle size={12} className="text-amber-500" />
              <span>SOS Emergency Dispatches</span>
            </h3>
            <div className="space-y-3">
              <div className="p-3 bg-red-50 border border-red-100 rounded-2xl flex flex-col gap-1">
                <span className="text-[9px] font-black text-red-650 bg-red-100 px-2 py-0.5 rounded-full uppercase self-start">TOWING DISPATCH</span>
                <p className="text-[11px] font-semibold text-secondary-800 mt-1">Jessica Davis proceeding towards 128 Ocean Dr for Heavy Towing call.</p>
              </div>
            </div>
          </div>

          <MapLegend />
        </div>
      </div>
    </div>
  );
};
