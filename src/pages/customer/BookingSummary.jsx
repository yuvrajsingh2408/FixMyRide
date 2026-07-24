import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCustomer } from '../../context/CustomerContext';
import Card from '../../components/Card';
import Button from '../../components/Button';
import StatusBadge from '../../components/StatusBadge';
import ConfirmationModal from '../../components/ConfirmationModal';
import { FaPhoneAlt, FaMapMarkerAlt, FaWrench, FaCoins, FaClock, FaTimes, FaRoute } from 'react-icons/fa';

const BookingSummary = () => {
  const { activeBooking, cancelBooking, vehicles } = useCustomer();
  const navigate = useNavigate();

  // Cancel dialog triggers
  const [isCancelOpen, setIsCancelOpen] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);
  
  // Call trigger UI
  const [callingState, setCallingState] = useState(false);

  useEffect(() => {
    if (!activeBooking) {
      navigate('/customer/dashboard');
    }
  }, [activeBooking, navigate]);

  if (!activeBooking) return null;

  const { id, breakdownType, status, estimatedCost, eta, location, mechanic, vehicleId } = activeBooking;
  const targetVehicle = vehicles.find((v) => v.id === vehicleId);
  const vehicleName = targetVehicle ? `${targetVehicle.brand} ${targetVehicle.model}` : 'Your Vehicle';

  const handleCancelBooking = () => {
    setIsCancelling(true);
    setTimeout(() => {
      cancelBooking();
      setIsCancelling(false);
      setIsCancelOpen(false);
      navigate('/customer/dashboard');
    }, 1500);
  };

  const handleContactMechanic = () => {
    setCallingState(true);
    setTimeout(() => {
      setCallingState(false);
      alert(`Initiating mock voice call to ${mechanic?.name || 'assigned mechanic'} at +1 (555) 345-0987...`);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col gap-1.5">
        <h1 className="font-display font-black text-secondary-800 text-3xl">Booking Summary</h1>
        <p className="text-secondary-500 text-sm">Review details and watch live progress updates of your breakdown request.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main Details block */}
        <div className="md:col-span-2 space-y-6">
          <Card
            title={`Assistance Booking Details`}
            subtitle={`Booking ID: ${id}`}
            headerActions={<StatusBadge status={status} />}
          >
            <div className="space-y-6">
              {/* Dispatch Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div className="flex gap-3">
                  <div className="h-9 w-9 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center shrink-0 border border-primary-100/30">
                    <FaWrench size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-secondary-400 font-bold font-display uppercase">Service Type</p>
                    <p className="font-extrabold text-secondary-800 mt-0.5">{breakdownType}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="h-9 w-9 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center shrink-0 border border-primary-100/30">
                    <FaMapMarkerAlt size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-secondary-400 font-bold font-display uppercase">Breakdown Location</p>
                    <p className="font-extrabold text-secondary-800 mt-0.5 truncate max-w-[200px]" title={location}>
                      {location}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="h-9 w-9 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center shrink-0 border border-primary-100/30">
                    <FaCoins size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-secondary-400 font-bold font-display uppercase">Estimated Cost</p>
                    <p className="font-extrabold text-secondary-800 mt-0.5">${estimatedCost.toFixed(2)}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="h-9 w-9 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center shrink-0 border border-primary-100/30">
                    <FaClock size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-secondary-400 font-bold font-display uppercase">Response Time (ETA)</p>
                    <p className="font-extrabold text-secondary-800 mt-0.5">
                      {status === 'Service Completed' ? 'Completed' : `${eta} mins remaining`}
                    </p>
                  </div>
                </div>
              </div>

              {/* Vehicle Subcard details */}
              <div className="p-4 bg-secondary-50 border border-secondary-100 rounded-xl flex justify-between items-center">
                <div>
                  <h4 className="text-xs font-bold text-secondary-400 uppercase tracking-widest font-display">Target Vehicle</h4>
                  <p className="text-sm font-extrabold text-secondary-800 mt-1">{vehicleName}</p>
                </div>
                {targetVehicle && (
                  <span className="text-[10px] font-bold text-secondary-600 bg-white border border-secondary-200 px-2.5 py-1 rounded-lg">
                    {targetVehicle.registrationNumber}
                  </span>
                )}
              </div>
            </div>
          </Card>
        </div>

        {/* Right side panel - Responder Info */}
        <div className="space-y-6">
          {mechanic ? (
            <Card title="Your Responder" subtitle="Verified Mechanic">
              <div className="space-y-5">
                {/* Mechanic Meta */}
                <div className="flex gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary-500 text-neutral-dark flex items-center justify-center font-display font-black text-sm shrink-0">
                    {mechanic.avatar}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-secondary-800 leading-tight">{mechanic.name}</h4>
                    <p className="text-[10px] text-secondary-400 font-semibold mt-0.5">{mechanic.experience} Experience</p>
                  </div>
                </div>

                {/* Mechanic CTA list */}
                <div className="space-y-2 pt-2 border-t border-secondary-100">
                  <Button
                    variant="primary"
                    className="w-full flex justify-center gap-2 py-2 text-xs"
                    onClick={handleContactMechanic}
                    isLoading={callingState}
                    icon={FaPhoneAlt}
                  >
                    Contact Mechanic
                  </Button>
                  <Link to="/customer/tracking" className="w-full">
                    <Button variant="outline" className="w-full flex justify-center gap-2 py-2 text-xs mt-2 bg-white" icon={FaRoute}>
                      Track Live Progress
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ) : (
            <Card title="Finding Responder" subtitle="FixMyRide Dispatch">
              <div className="py-4 flex flex-col items-center justify-center text-center space-y-4">
                <div className="h-8 w-8 rounded-full border-4 border-t-primary-500 border-r-primary-100 border-b-primary-100 border-l-primary-100 animate-spin" />
                <div>
                  <p className="text-xs font-bold text-secondary-800">Searching Nearby Mechanics</p>
                  <p className="text-[10px] text-secondary-400 mt-1 max-w-[180px]">Contacting online workshops in your immediate area.</p>
                </div>
                <Link to="/customer/mechanics" className="w-full">
                  <Button variant="primary" size="sm" className="w-full text-xs py-2">
                    View Provider Map
                  </Button>
                </Link>
              </div>
            </Card>
          )}

          {/* Cancellation Trigger */}
          <div className="bg-red-50/50 border border-red-200/40 rounded-2xl p-5 flex flex-col gap-3">
            <div>
              <h4 className="text-xs font-bold text-red-800 font-display">Need to cancel?</h4>
              <p className="text-[10px] text-secondary-400 mt-0.5 leading-relaxed">
                You can cancel free of charge until the mechanic has travelled halfway.
              </p>
            </div>
            <Button
              variant="outline"
              className="text-xs py-2 text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300 w-full"
              onClick={() => setIsCancelOpen(true)}
              icon={FaTimes}
            >
              Cancel Assistance Request
            </Button>
          </div>
        </div>
      </div>

      {/* Cancellation Confirmation Dialog */}
      <ConfirmationModal
        isOpen={isCancelOpen}
        onClose={() => setIsCancelOpen(false)}
        onConfirm={handleCancelBooking}
        title="Cancel Your Rescue Dispatch?"
        message="Are you sure you want to recall this mechanic? The service charges will be voided, and online responders will be notified."
        confirmText="Yes, Cancel Request"
        cancelText="Keep Booking"
        variant="danger"
        isLoading={isCancelling}
      />
    </div>
  );
};

export default BookingSummary;
