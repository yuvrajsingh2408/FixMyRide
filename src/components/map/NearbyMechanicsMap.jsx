import React, { useState, useEffect } from 'react';
import { MapContainer } from './MapContainer';
import { LocationSearch } from './LocationSearch';
import { CurrentLocationButton } from './CurrentLocationButton';
import { MapLegend } from './MapLegend';
import { FaFilter, FaStar, FaWrench, FaLocationArrow } from 'react-icons/fa';

export const NearbyMechanicsMap = ({ onSelectMechanic }) => {
  const [center, setCenter] = useState({ lat: 25.7617, lng: -80.1918, address: 'Miami, FL' });
  const [selectedMechanic, setSelectedMechanic] = useState(null);
  
  // Filter settings
  const [maxDistance, setMaxDistance] = useState(5);
  const [minRating, setMinRating] = useState(3.0);
  const [vehicleFilter, setVehicleFilter] = useState('All');

  // Roster of nearby mechanics
  const mechanicsList = [
    { id: 'm1', name: 'Robert Miller', lat: 25.7650, lng: -80.1950, distance: 0.8, eta: '8 mins', rating: 4.8, price: 85.00, vehicle: 'Sedans', specialty: 'Flat Tyre Replacement' },
    { id: 'm2', name: 'Mike Kowalski', lat: 25.7590, lng: -80.1870, distance: 1.5, eta: '12 mins', rating: 4.9, price: 120.00, vehicle: 'SUVs', specialty: 'Engine Repair' },
    { id: 'm3', name: 'Jessica Davis', lat: 25.7720, lng: -80.2010, distance: 2.3, eta: '18 mins', rating: 4.5, price: 95.00, vehicle: 'Light Trucks', specialty: 'Towing' },
    { id: 'm4', name: 'Sarah Connor', lat: 25.7510, lng: -80.1800, distance: 3.6, eta: '22 mins', rating: 4.0, price: 75.00, vehicle: 'Sedans', specialty: 'Battery Jump Start' }
  ];

  const filteredMechanics = mechanicsList.filter(m => {
    if (m.distance > maxDistance) return false;
    if (m.rating < minRating) return false;
    if (vehicleFilter !== 'All' && m.vehicle !== vehicleFilter) return false;
    return true;
  });

  const markers = [
    { id: 'customer', lat: center.lat, lng: center.lng, title: 'Your Location (Drag to change)', type: 'Customer', draggable: true },
    ...filteredMechanics.map(m => ({
      id: m.id,
      lat: m.lat,
      lng: m.lng,
      title: m.name,
      type: 'Mechanic',
      details: `${m.specialty} • ${m.eta} away`
    }))
  ];

  const handleMarkerDrag = (id, newCoords) => {
    if (id === 'customer') {
      setCenter(prev => ({
        ...prev,
        lat: newCoords.lat,
        lng: newCoords.lng,
        address: `Lat: ${newCoords.lat.toFixed(4)}, Lng: ${newCoords.lng.toFixed(4)}`
      }));
    }
  };

  const handleMapClick = (coords) => {
    setCenter(prev => ({
      ...prev,
      lat: coords.lat,
      lng: coords.lng,
      address: `Lat: ${coords.lat.toFixed(4)}, Lng: ${coords.lng.toFixed(4)}`
    }));
  };

  return (
    <div className="space-y-6">
      {/* Search & Relocator */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-secondary-200/60 rounded-3xl p-4 shadow-sm">
        <div className="flex-1">
          <label className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider mb-1 block">Specify Breakdown Area</label>
          <LocationSearch
            placeholder="Search address, city, or landmark..."
            onLocationSelect={(loc) => setCenter(loc)}
          />
        </div>
        <div className="self-end md:self-auto flex items-center gap-2">
          <CurrentLocationButton onLocationDetect={(loc) => setCenter(loc)} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Panel (2/3) */}
        <div className="lg:col-span-2 relative bg-secondary-900 border border-secondary-800 rounded-3xl overflow-hidden h-[450px] shadow-lg">
          <MapContainer
            center={center}
            zoom={14}
            markers={markers}
            onMarkerDrag={handleMarkerDrag}
            onMapClick={handleMapClick}
            theme="dark"
            className="w-full h-full"
          />
        </div>

        {/* Filters and List (1/3) */}
        <div className="space-y-4">
          <div className="bg-white border border-secondary-200/60 rounded-3xl p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-black font-display text-secondary-850 uppercase tracking-wider flex items-center gap-2">
              <FaFilter size={12} className="text-primary-500" />
              <span>Filters</span>
            </h3>

            {/* Distance Filter */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px] font-bold text-secondary-600">
                <span>Max Distance</span>
                <span>{maxDistance} miles</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                step="1"
                value={maxDistance}
                onChange={(e) => setMaxDistance(parseInt(e.target.value))}
                className="w-full h-1 bg-secondary-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
              />
            </div>

            {/* Rating Filter */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px] font-bold text-secondary-600">
                <span>Min Rating</span>
                <span>{minRating}★+</span>
              </div>
              <input
                type="range"
                min="3"
                max="5"
                step="0.5"
                value={minRating}
                onChange={(e) => setMinRating(parseFloat(e.target.value))}
                className="w-full h-1 bg-secondary-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
              />
            </div>

            {/* Vehicle Type Filter */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider">Vehicle compatibility</label>
              <select
                value={vehicleFilter}
                onChange={(e) => setVehicleFilter(e.target.value)}
                className="w-full rounded-xl px-3 py-2 bg-secondary-50 border border-secondary-200 focus:outline-none focus-ring text-xs text-secondary-750 font-semibold"
              >
                <option value="All">All Types</option>
                <option value="Sedans">Sedans</option>
                <option value="SUVs">SUVs</option>
                <option value="Light Trucks">Light Trucks</option>
              </select>
            </div>
          </div>

          <MapLegend />
        </div>
      </div>

      {/* Nearby Mechanics cards listing */}
      <div className="space-y-3">
        <h3 className="text-sm font-black font-display text-secondary-800 uppercase tracking-wider">
          Nearby Responders ({filteredMechanics.length})
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredMechanics.map(m => (
            <div key={m.id} className="bg-white border border-secondary-200/60 rounded-3xl p-5 shadow-xs hover:shadow-md transition-shadow flex justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-2xl bg-primary-100 text-primary-700 flex items-center justify-center font-display font-black text-sm">
                  {m.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="text-xs font-black text-secondary-800">{m.name}</h4>
                  <p className="text-[10px] text-secondary-450 font-semibold mt-0.5">{m.specialty}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="text-[9px] font-bold text-secondary-500 bg-secondary-100 px-2 py-0.5 rounded-md flex items-center gap-1">
                      <FaStar className="text-amber-500" size={8} />
                      {m.rating}
                    </span>
                    <span className="text-[9px] font-bold text-secondary-500 bg-secondary-100 px-2 py-0.5 rounded-md">
                      {m.distance} miles
                    </span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSelectMechanic(m)}
                className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-neutral-dark font-display font-extrabold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                Book Assistance
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
