import React from 'react';
import { MapContainer } from './MapContainer';
import { FaRoute, FaLocationArrow, FaExternalLinkAlt } from 'react-icons/fa';

export const CustomerTracker = ({ job }) => {
  if (!job) return null;

  const customerLat = job.latitude || 25.7617;
  const customerLng = job.longitude || -80.1918;

  const mechanicLat = customerLat + 0.003;
  const mechanicLng = customerLng + 0.003;

  const markers = [
    { id: 'customer', lat: customerLat, lng: customerLng, title: job.customerName || 'Customer', type: 'Customer' },
    { id: 'mechanic', lat: mechanicLat, lng: mechanicLng, title: 'Your Location', type: 'Mechanic' }
  ];

  const routes = [[
    { lat: customerLat, lng: customerLng },
    { lat: (customerLat + mechanicLat) / 2 + 0.001, lng: (customerLng + mechanicLng) / 2 },
    { lat: mechanicLat, lng: mechanicLng }
  ]];

  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${mechanicLat},${mechanicLng}&destination=${customerLat},${customerLng}&travelmode=driving`;

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white border border-secondary-200/60 rounded-3xl p-5 shadow-xs">
        <div className="flex gap-4">
          <div>
            <span className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider block mb-0.5">Target Distance</span>
            <span className="text-sm font-black text-secondary-800 flex items-center gap-1 font-display">
              <FaRoute className="text-primary-500" size={10} />
              {job.distance || '1.5 miles'}
            </span>
          </div>
          <div>
            <span className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider block mb-0.5">Time Remaining</span>
            <span className="text-sm font-black text-secondary-800 flex items-center gap-1 font-display">
              <FaLocationArrow className="text-blue-500" size={10} />
              {job.eta || '12 mins'}
            </span>
          </div>
        </div>

        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2.5 bg-primary-500 hover:bg-primary-600 text-neutral-dark font-display font-black text-xs rounded-xl shadow-xs transition-colors flex items-center gap-2 cursor-pointer"
        >
          <FaExternalLinkAlt size={10} />
          <span>Launch Google Maps</span>
        </a>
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
    </div>
  );
};
