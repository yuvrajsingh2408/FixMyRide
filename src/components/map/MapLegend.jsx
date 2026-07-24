import React from 'react';
import { FaMapMarkerAlt } from 'react-icons/fa';

export const MapLegend = () => {
  return (
    <div className="bg-white border border-secondary-200/60 rounded-3xl p-4 shadow-lg space-y-3">
      <h4 className="text-xs font-black font-display text-secondary-800 uppercase tracking-wider">Map Legend</h4>
      <div className="grid grid-cols-2 gap-3 text-[11px] font-semibold text-secondary-600">
        <div className="flex items-center gap-2">
          <span className="p-1.5 bg-red-500 text-white rounded-lg"><FaMapMarkerAlt size={10} /></span>
          <span>Customer</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="p-1.5 bg-primary-500 text-neutral-dark rounded-lg"><FaMapMarkerAlt size={10} /></span>
          <span>Mechanics</span>
        </div>
        <div className="flex items-center gap-2 col-span-2">
          <span className="p-1.5 bg-blue-500 text-white rounded-lg"><FaMapMarkerAlt size={10} /></span>
          <span>Services (SOS stations)</span>
        </div>
      </div>
    </div>
  );
};
