import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCustomer } from '../../context/CustomerContext';
import { NearbyMechanicsMap } from '../../components/map/NearbyMechanicsMap';

const NearbyMechanics = () => {
  const { activeBooking, selectMechanic } = useCustomer();
  const navigate = useNavigate();

  // Redirect to request assistance page if there is no booking requested yet
  useEffect(() => {
    if (!activeBooking) {
      navigate('/customer/request');
    }
  }, [activeBooking, navigate]);

  const handleBookMechanic = (mechanic) => {
    selectMechanic(mechanic);
    navigate('/customer/booking-summary');
  };

  if (!activeBooking) return null;

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col gap-1.5">
        <h1 className="font-display font-black text-secondary-800 text-3xl">Nearby Mechanics</h1>
        <p className="text-secondary-500 text-sm">
          Relocate your breakdown pin, set filters, and select one of our nearby verified responders.
        </p>
      </div>

      <NearbyMechanicsMap onSelectMechanic={handleBookMechanic} />
    </div>
  );
};

export default NearbyMechanics;
