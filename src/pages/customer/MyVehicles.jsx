import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCustomer } from '../../context/CustomerContext';
import Card from '../../components/Card';
import Button from '../../components/Button';
import VehicleCard from '../../components/VehicleCard';
import EmptyState from '../../components/EmptyState';
import ConfirmationModal from '../../components/ConfirmationModal';
import { FaPlus, FaCar } from 'react-icons/fa';

const MyVehicles = () => {
  const { vehicles, deleteVehicle } = useCustomer();
  const navigate = useNavigate();

  // Dialog and drawer states
  const [selectedVehicle, setSelectedVehicle] = useState(null); // Details modal
  const [deletingId, setDeletingId] = useState(null); // ID for confirmation
  const [isDeleting, setIsDeleting] = useState(false);

  const handleConfirmDelete = () => {
    setIsDeleting(true);
    setTimeout(() => {
      deleteVehicle(deletingId);
      setIsDeleting(false);
      setDeletingId(null);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <h1 className="font-display font-black text-secondary-800 text-3xl">FixMyRide Garage</h1>
          <p className="text-secondary-500 text-sm">
            Manage your registered fleet. Quick-select any vehicle to report breakdowns and summon help.
          </p>
        </div>
        <Link to="/customer/vehicles/add" className="self-start sm:self-auto">
          <Button variant="primary" icon={FaPlus}>
            Add New Vehicle
          </Button>
        </Link>
      </div>

      {/* Grid List */}
      {(!vehicles || vehicles.length === 0) ? (
        <EmptyState
          title="Your Garage is Empty"
          description="You haven't registered any vehicles yet. Register a vehicle to make breakdown reporting lightning fast."
          actionText="Add a Vehicle"
          onAction={() => navigate('/customer/vehicles/add')}
          icon={FaCar}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(vehicles || []).map((v) => (
            <VehicleCard
              key={v.id}
              vehicle={v}
              onEdit={(veh) => navigate(`/customer/vehicles/edit/${veh.id}`)}
              onDelete={(id) => setDeletingId(id)}
              onViewDetails={(veh) => setSelectedVehicle(veh)}
            />
          ))}
        </div>
      )}

      {/* Detailed Vehicle specs overlay modal */}
      {selectedVehicle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-secondary-900/60 backdrop-blur-xs" onClick={() => setSelectedVehicle(null)} />
          
          {/* Dialog Body */}
          <div className="relative bg-white rounded-2xl border border-secondary-200 shadow-2xl max-w-md w-full p-6 space-y-5 z-10 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-primary-500 uppercase bg-primary-50 px-2.5 py-0.5 rounded-full">
                  {selectedVehicle.type}
                </span>
                <h3 className="font-display font-black text-secondary-800 text-xl mt-1.5">
                  {selectedVehicle.brand} {selectedVehicle.model}
                </h3>
                <p className="text-xs text-secondary-400 font-bold tracking-wider mt-0.5">
                  PLATE: {selectedVehicle.registrationNumber}
                </p>
              </div>
              <button
                onClick={() => setSelectedVehicle(null)}
                className="text-secondary-400 hover:text-secondary-600 focus:outline-none text-xl font-bold cursor-pointer"
              >
                &times;
              </button>
            </div>

            {/* Spec Sheet Grid */}
            <div className="divide-y divide-secondary-100/60 text-xs font-semibold text-secondary-500">
              <div className="flex justify-between py-2.5">
                <span>Fuel Type</span>
                <span className="text-secondary-800 font-bold">{selectedVehicle.fuelType}</span>
              </div>
              <div className="flex justify-between py-2.5">
                <span>Manufacture Year</span>
                <span className="text-secondary-800 font-bold">{selectedVehicle.year}</span>
              </div>
              <div className="flex justify-between py-2.5">
                <span>Color</span>
                <span className="text-secondary-800 font-bold">{selectedVehicle.color}</span>
              </div>
              <div className="flex justify-between py-2.5">
                <span>Insurance Number</span>
                <span className="text-secondary-800 font-bold">{selectedVehicle.insuranceNumber}</span>
              </div>
              <div className="flex justify-between py-2.5">
                <span>Insurance Status</span>
                <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${selectedVehicle.insuranceStatus === 'Active' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-rose-50 text-rose-600 border border-rose-100'}`}>
                  {selectedVehicle.insuranceStatus}
                </span>
              </div>
              <div className="flex justify-between py-2.5">
                <span>Last General Service</span>
                <span className="text-secondary-800 font-bold">{selectedVehicle.lastServiceDate}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-secondary-100 flex gap-2">
              <Button
                variant="outline"
                className="flex-1 py-2 text-xs bg-white"
                onClick={() => setSelectedVehicle(null)}
              >
                Close Spec Sheet
              </Button>
              <Button
                variant="primary"
                className="flex-1 py-2 text-xs"
                onClick={() => {
                  setSelectedVehicle(null);
                  navigate(`/customer/vehicles/edit/${selectedVehicle.id}`);
                }}
              >
                Edit Specifications
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Delete vehicle confirmation modal */}
      <ConfirmationModal
        isOpen={!!deletingId}
        onClose={() => setDeletingId(null)}
        onConfirm={handleConfirmDelete}
        title="Remove Vehicle from Garage?"
        message="Are you sure you want to delete this vehicle? You will no longer be able to select it when requesting roadside assistance, and its registration data will be wiped."
        confirmText="Delete Vehicle"
        cancelText="Cancel"
        variant="danger"
        isLoading={isDeleting}
      />
    </div>
  );
};

export default MyVehicles;
