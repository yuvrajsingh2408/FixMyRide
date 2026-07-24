import React from 'react';
import { FaStar, FaMapMarkerAlt, FaClock, FaDollarSign, FaShieldAlt } from 'react-icons/fa';
import Button from './Button';

/**
 * Reusable Mechanic Profile Card
 */
const MechanicCard = ({ mechanic, onBook, onViewProfile }) => {
  const { name, rating, experience, distance, eta, serviceCharges, availabilityStatus } = mechanic;
  
  // Custom initial circle for mechanic profile pic
  const initials = name.split(' ').map(n => n[0]).join('');

  return (
    <div className="bg-white border border-secondary-200/60 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between p-6 space-y-4">
      {/* Header Info */}
      <div className="flex gap-4">
        <div className="h-12 w-12 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center font-display font-black text-sm shrink-0 border border-primary-200">
          {initials}
        </div>
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <h4 className="font-display font-bold text-secondary-800 text-base leading-tight">
              {name}
            </h4>
            <span className={`h-2 w-2 rounded-full ${availabilityStatus === 'Online' ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'}`} />
          </div>
          <p className="text-xs text-secondary-400 font-semibold">{experience} experience</p>
          <div className="flex items-center gap-1 text-xs text-amber-500 font-bold">
            <FaStar className="shrink-0" />
            <span>{rating.toFixed(1)}</span>
            <span className="text-[10px] text-secondary-400 font-medium">(48 reviews)</span>
          </div>
        </div>
      </div>

      {/* Mechanics Meta Indicators */}
      <div className="grid grid-cols-3 gap-2 bg-secondary-50 p-3 rounded-xl border border-secondary-100/50 text-center">
        <div className="space-y-1">
          <div className="flex justify-center text-primary-500"><FaMapMarkerAlt size={12} /></div>
          <p className="text-[10px] text-secondary-400 font-bold font-display uppercase">Distance</p>
          <p className="text-xs font-black text-secondary-800">{distance}</p>
        </div>
        <div className="space-y-1 border-x border-secondary-200/60">
          <div className="flex justify-center text-primary-500"><FaClock size={12} /></div>
          <p className="text-[10px] text-secondary-400 font-bold font-display uppercase">ETA</p>
          <p className="text-xs font-black text-secondary-800">{eta}</p>
        </div>
        <div className="space-y-1">
          <div className="flex justify-center text-primary-500"><FaDollarSign size={12} /></div>
          <p className="text-[10px] text-secondary-400 font-bold font-display uppercase">Base Fee</p>
          <p className="text-xs font-black text-secondary-800">${serviceCharges}</p>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-2.5 pt-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onViewProfile(mechanic)}
          className="flex-1 text-xs py-2 bg-white"
        >
          Profile
        </Button>
        <Button
          variant="primary"
          size="sm"
          onClick={() => onBook(mechanic)}
          className="flex-1 text-xs py-2"
        >
          Book Now
        </Button>
      </div>
    </div>
  );
};

export default MechanicCard;
