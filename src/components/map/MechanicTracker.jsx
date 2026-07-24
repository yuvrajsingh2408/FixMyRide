import React from 'react';
import { MapContainer } from './MapContainer';
import { FaRoute, FaLocationArrow, FaTachometerAlt } from 'react-icons/fa';

export const MechanicTracker = ({ booking }) => {
  if (!booking) return null;

  const customerLat = booking.latitude || 25.7617;
  const customerLng = booking.longitude || -80.1918;

  const mechanicLat = booking.latitude ? (booking.latitude + 0.003) : 25.7647;
  const mechanicLng = booking.longitude ? (booking.longitude + 0.003) : -80.1888;

  const markers = [
    { id: 'customer', lat: customerLat, lng: customerLng, title: 'Your Location', type: 'Customer' },
    { id: 'mechanic', lat: mechanicLat, lng: mechanicLng, title: booking.mechanic?.name || 'Mechanic', type: 'Mechanic' }
  ];

  const routes = [[
    { lat: customerLat, lng: customerLng },
    { lat: (customerLat + mechanicLat) / 2 + 0.001, lng: (customerLng + mechanicLng) / 2 },
    { lat: mechanicLat, lng: mechanicLng }
  ]];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-4 bg-white border border-secondary-200/60 rounded-3xl p-5 shadow-xs">
        <div className="text-center border-r border-secondary-100 last:border-0">
          <span className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider block mb-1">Time Remaining</span>
          <span className="text-base font-black text-secondary-800 flex items-center justify-center gap-1.5 font-display">
            <FaLocationArrow className="text-primary-500 animate-pulse" size={12} />
            {booking.eta || '12 mins'}
          </span>
        </div>
        <div className="text-center border-r border-secondary-100 last:border-0">
          <span className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider block mb-1">Distance</span>
          <span className="text-base font-black text-secondary-800 flex items-center justify-center gap-1.5 font-display">
            <FaRoute className="text-blue-500" size={12} />
            {booking.distance || '1.8 miles'}
          </span>
        </div>
        <div className="text-center last:border-0">
          <span className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider block mb-1">Speed</span>
          <span className="text-base font-black text-secondary-800 flex items-center justify-center gap-1.5 font-display">
            <FaTachometerAlt className="text-emerald-500" size={12} />
            {booking.speed || '24 mph'}
          </span>
        </div>
      </div>

      <div className="relative bg-secondary-900 border border-secondary-800 rounded-3xl overflow-hidden h-[380px] shadow-lg">
        <MapContainer
          center={{ lat: (customerLat + mechanicLat) / 2, lng: (customerLng + mechanicLng) / 2 }}
          zoom={14}
          markers={markers}
          routes={routes}
          theme="dark"
          className="w-full h-full"
        />
      </div>

      <div className="bg-white border border-secondary-200/60 rounded-3xl p-5 shadow-xs space-y-3">
        <h4 className="text-xs font-black font-display text-secondary-850 uppercase tracking-wider">Navigation updates</h4>
        <div className="space-y-2">
          <div className="flex gap-2.5 items-start">
            <span className="h-1.5 w-1.5 rounded-full bg-primary-500 mt-1.5 shrink-0" />
            <p className="text-[11px] font-medium text-secondary-650">Mechanic accepted assignment, departed from dispatcher base garage.</p>
          </div>
          <div className="flex gap-2.5 items-start">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
            <p className="text-[11px] font-medium text-secondary-650">Heading North-West towards Broad Ave, estimated path traffic check passed.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
