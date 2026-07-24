import React from 'react';
import { FaTrash, FaEdit, FaInfoCircle, FaGasPump, FaChargingStation, FaCalendarAlt, FaShieldAlt } from 'react-icons/fa';
import Button from './Button';
import StatusBadge from './StatusBadge';

/**
 * Reusable Vehicle Card
 */
const VehicleCard = ({ vehicle, onEdit, onDelete, onViewDetails }) => {
  const { id, type, brand, model, year, registrationNumber, fuelType, color, insuranceStatus, lastServiceDate } = vehicle;

  // Custom vector illustrations for vehicle categories
  const getVehicleSVG = (cat) => {
    const norm = cat?.toLowerCase() || '';
    if (norm === 'suv' || norm === 'truck') {
      return (
        <svg className="w-24 h-12 text-primary-500/80 drop-shadow" viewBox="0 0 100 40" fill="currentColor">
          <path d="M5 25 L10 25 C10 21, 20 21, 20 25 L35 25 C35 15, 65 15, 65 25 L80 25 C80 21, 90 21, 90 25 L95 25 C95 20, 85 10, 70 8 L50 8 L30 14 L12 18 L5 25" />
          <circle cx="15" cy="27" r="6" fill="#1e293b" />
          <circle cx="15" cy="27" r="2.5" fill="#f8fafc" />
          <circle cx="85" cy="27" r="6" fill="#1e293b" />
          <circle cx="85" cy="27" r="2.5" fill="#f8fafc" />
        </svg>
      );
    }
    // Default sedan/electric
    return (
      <svg className="w-24 h-12 text-primary-500/80 drop-shadow" viewBox="0 0 100 40" fill="currentColor">
        <path d="M5 25 L15 25 C15 21, 25 21, 25 25 L65 25 C65 21, 75 21, 75 25 L95 25 C95 21, 90 12, 75 10 L50 10 L30 13 L15 17 L5 25" />
        <circle cx="20" cy="27" r="6" fill="#1e293b" />
        <circle cx="20" cy="27" r="2.5" fill="#f8fafc" />
        <circle cx="70" cy="27" r="6" fill="#1e293b" />
        <circle cx="70" cy="27" r="2.5" fill="#f8fafc" />
      </svg>
    );
  };

  return (
    <div className="bg-white border border-secondary-200/60 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all group flex flex-col justify-between">
      {/* Header Info */}
      <div className="p-6 pb-4 flex justify-between items-start gap-4">
        <div>
          <span className="text-[10px] font-bold tracking-widest text-primary-500 uppercase font-display bg-primary-50 px-2.5 py-0.5 rounded-full">
            {type}
          </span>
          <h4 className="font-display font-black text-secondary-800 text-lg mt-1 group-hover:text-primary-600 transition-colors">
            {brand} {model}
          </h4>
          <p className="text-xs text-secondary-400 font-bold tracking-wider mt-0.5 uppercase">
            {registrationNumber}
          </p>
        </div>
        <StatusBadge status={insuranceStatus} />
      </div>

      {/* SVG Image representation */}
      <div className="px-6 py-3 bg-secondary-50/50 flex items-center justify-center border-y border-secondary-100/50">
        {getVehicleSVG(type)}
      </div>

      {/* Details Grid */}
      <div className="p-6 pt-4 space-y-3 text-xs text-secondary-500 font-semibold">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            {fuelType === 'Electric' ? <FaChargingStation className="text-primary-500" /> : <FaGasPump className="text-secondary-400" />}
            Fuel Type
          </span>
          <span className="text-secondary-700 font-bold">{fuelType}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <FaCalendarAlt className="text-secondary-400" />
            Last Service
          </span>
          <span className="text-secondary-700 font-bold">{lastServiceDate}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <FaShieldAlt className="text-secondary-400" />
            Color & Year
          </span>
          <span className="text-secondary-700 font-bold">{color} • {year}</span>
        </div>
      </div>

      {/* Action Footer */}
      <div className="px-6 py-4 bg-secondary-50 border-t border-secondary-100/50 flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onViewDetails(vehicle)}
          className="flex-1 text-[11px]"
          icon={FaInfoCircle}
        >
          Details
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onEdit(vehicle)}
          className="p-2 text-secondary-600 hover:text-primary-600 hover:bg-primary-50 hover:border-primary-200"
          icon={FaEdit}
        />
        <Button
          variant="outline"
          size="sm"
          onClick={() => onDelete(id)}
          className="p-2 text-secondary-600 hover:text-red-600 hover:bg-red-50 hover:border-red-200"
          icon={FaTrash}
        />
      </div>
    </div>
  );
};

export default VehicleCard;
