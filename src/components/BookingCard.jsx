import React from 'react';
import { Link } from 'react-router-dom';
import { FaClock, FaMapMarkerAlt, FaWrench, FaArrowRight } from 'react-icons/fa';
import StatusBadge from './StatusBadge';

/**
 * Reusable Active Booking Banner Card for Dashboard Overview
 */
const BookingCard = ({ booking, vehicleName }) => {
  const { id, breakdownType, status, eta, location, mechanic } = booking;

  return (
    <div className="bg-gradient-to-r from-secondary-900 to-secondary-800 text-white rounded-2xl border border-secondary-800 p-6 shadow-lg space-y-4 relative overflow-hidden">
      {/* Background Graphic Decorator */}
      <div className="absolute top-0 right-0 -translate-y-6 translate-x-6 h-36 w-36 rounded-full bg-primary-500/10 blur-xl pointer-events-none" />

      {/* Header */}
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold bg-primary-500 text-neutral-dark px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Active Request
            </span>
            <span className="text-xs font-semibold text-secondary-400 font-display">ID: {id}</span>
          </div>
          <h3 className="font-display font-black text-xl flex items-center gap-2 mt-1">
            <FaWrench className="text-primary-400 shrink-0 text-base" />
            {breakdownType}
          </h3>
          <p className="text-xs text-secondary-300 font-semibold">{vehicleName}</p>
        </div>
        <StatusBadge status={status} />
      </div>

      {/* Details Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-secondary-800/80 text-xs text-secondary-300 font-semibold">
        <div className="flex items-center gap-2">
          <FaMapMarkerAlt className="text-secondary-400 shrink-0" />
          <span className="truncate">{location}</span>
        </div>
        <div className="flex items-center gap-2">
          <FaClock className="text-secondary-400 shrink-0" />
          <span>{status === 'Service Completed' ? 'Completed' : `Estimated Arrival: ${eta} mins`}</span>
        </div>
      </div>

      {/* Mechanic Assigned Segment */}
      {mechanic && (
        <div className="flex items-center justify-between bg-secondary-800/50 p-3 rounded-xl border border-secondary-800/80">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-primary-500/20 text-primary-300 border border-primary-500/20 flex items-center justify-center font-bold text-xs">
              {mechanic.avatar}
            </div>
            <div>
              <p className="text-xs font-bold text-white leading-tight">{mechanic.name}</p>
              <p className="text-[10px] text-secondary-400 font-medium">Assigned Responder</p>
            </div>
          </div>
          <span className="text-xs font-black text-primary-400">{mechanic.distance} away</span>
        </div>
      )}

      {/* Footer CTA */}
      <div className="flex justify-end pt-2">
        <Link
          to={status === 'Request Sent' ? '/customer/mechanics' : '/customer/tracking'}
          className="inline-flex items-center gap-2 text-xs font-bold text-primary-400 hover:text-primary-300 hover:underline transition-all cursor-pointer"
        >
          {status === 'Request Sent' ? 'Choose Near Mechanics' : 'Open Live Dispatch Tracking'}
          <FaArrowRight size={12} />
        </Link>
      </div>
    </div>
  );
};

export default BookingCard;
