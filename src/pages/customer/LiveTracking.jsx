import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCustomer } from '../../context/CustomerContext';
import Card from '../../components/Card';
import Timeline from '../../components/Timeline';
import Button from '../../components/Button';
import StatusBadge from '../../components/StatusBadge';
import { FaPhoneAlt, FaStar, FaChevronRight, FaWrench, FaLocationArrow } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { MechanicTracker } from '../../components/map/MechanicTracker';

const LiveTracking = () => {
  const { activeBooking, completeBooking, statuses, vehicles } = useCustomer();
  const navigate = useNavigate();

  // Selected rating stars
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);

  useEffect(() => {
    if (!activeBooking) {
      navigate('/customer/dashboard');
    }
  }, [activeBooking, navigate]);

  if (!activeBooking) return null;

  const { id, breakdownType, status, eta, mechanic, vehicleId } = activeBooking;
  const targetVehicle = vehicles.find((v) => v.id === vehicleId);
  const vehicleName = targetVehicle ? `${targetVehicle.brand} ${targetVehicle.model}` : 'Vehicle';

  // Compute mechanic position coordinates on SVG map based on status
  const getMechanicCoords = () => {
    switch (status) {
      case 'Request Sent':
        return { x: 90, y: 15, visible: false };
      case 'Accepted':
        return { x: 85, y: 15, visible: true };
      case 'Mechanic On The Way':
        return { x: 55, y: 22, visible: true };
      case 'Arrived':
      case 'Service Started':
      case 'Service Completed':
      default:
        return { x: 30, y: 28, visible: true };
    }
  };

  const mechPos = getMechanicCoords();

  const handleFinishRating = () => {
    completeBooking(rating);
    navigate('/customer/dashboard');
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold bg-primary-500 text-neutral-dark px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Emergency Dispatch
            </span>
            <span className="text-xs text-secondary-400 font-bold font-display">ID: {id}</span>
          </div>
          <h1 className="font-display font-black text-secondary-800 text-3xl mt-1">Live Tracking</h1>
        </div>
        <div className="self-start sm:self-auto">
          <StatusBadge status={status} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <MechanicTracker booking={activeBooking} />
        </div>

        {/* Sidebar Status Progression (1/3 cols) */}
        <div className="space-y-6">
          {/* Dispatch Status Progress List */}
          <Card title="Status History" subtitle="Live dispatch tracking">
            <Timeline steps={statuses} currentStatus={status} layout="vertical" />
          </Card>

          {/* Mechanic Details */}
          {mechanic && (
            <Card title="Your Mechanic">
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="h-10 w-10 rounded-xl bg-primary-500 text-neutral-dark flex items-center justify-center font-display font-black text-sm shrink-0 border border-primary-600/20">
                    {mechanic.avatar}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-secondary-800 leading-tight">{mechanic.name}</h4>
                    <p className="text-[10px] text-secondary-400 font-semibold mt-0.5">{mechanic.experience} Experience</p>
                    <div className="flex items-center gap-1 text-xs text-amber-500 font-bold mt-1">
                      <FaStar />
                      <span>{mechanic.rating.toFixed(1)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-2 border-t border-secondary-100">
                  <Button
                    variant="outline"
                    className="w-full flex justify-center gap-2 py-2 text-xs bg-white"
                    onClick={() => alert(`Dialing responder at ${mechanic.phone}...`)}
                    icon={FaPhoneAlt}
                  >
                    Call Responder
                  </Button>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>

      {/* Completed Rating Prompt Modal Overlay */}
      {status === 'Service Completed' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-secondary-900/60 backdrop-blur-xs" />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative bg-white border border-secondary-200 shadow-2xl rounded-2xl max-w-md w-full p-6 text-center space-y-5 z-10"
          >
            <div className="h-14 w-14 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto border border-emerald-100">
              <FaWrench size={24} />
            </div>

            <div>
              <h3 className="font-display font-black text-secondary-800 text-lg leading-tight">
                Service Completed Successfully!
              </h3>
              <p className="text-xs text-secondary-500 mt-1.5 leading-relaxed">
                {mechanic?.name || 'Your responder'} has finished repairs. Rate your assistance provider to complete the session.
              </p>
            </div>

            {/* Interactive Stars */}
            <div className="flex items-center justify-center gap-1.5 pt-2">
              {[1, 2, 3, 4, 5].map((star) => {
                const filled = star <= (hoverRating || rating);
                return (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="text-2xl text-amber-400 focus:outline-none cursor-pointer transform hover:scale-110 transition-transform"
                  >
                    <FaStar fill={filled ? '#f59e0b' : 'none'} stroke="#f59e0b" strokeWidth={filled ? 0 : 25} />
                  </button>
                );
              })}
            </div>

            <Button variant="primary" className="w-full py-2.5 text-xs font-bold font-display" onClick={handleFinishRating}>
              Submit Rating & Return to Dashboard
            </Button>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default LiveTracking;
