import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMechanic } from '../../context/MechanicContext';
import Card from '../../components/Card';
import Button from '../../components/Button';
import ConfirmationModal from '../../components/ConfirmationModal';
import EmptyState from '../../components/EmptyState';
import { FaMapMarkerAlt, FaPhoneAlt, FaComments, FaArrowRight, FaRoute, FaCheckCircle, FaCarCrash } from 'react-icons/fa';
import { CustomerTracker } from '../../components/map/CustomerTracker';

const ActiveJobs = () => {
  const { activeJobs, updateJobStatus } = useMechanic();
  const navigate = useNavigate();

  // Completion modal state
  const [completeJobId, setCompleteJobId] = useState(null);
  const [isCompleting, setIsCompleting] = useState(false);

  const statusChain = ['Accepted', 'On The Way', 'Arrived', 'Repair Started', 'Repair Completed'];

  const getNextStatus = (currentStatus) => {
    const idx = statusChain.indexOf(currentStatus);
    if (idx !== -1 && idx < statusChain.length - 1) {
      return statusChain[idx + 1];
    }
    return null;
  };

  const handleUpdateStatus = (jobId, currentStatus) => {
    const next = getNextStatus(currentStatus);
    if (!next) return;

    if (next === 'Repair Completed') {
      setCompleteJobId(jobId);
    } else {
      updateJobStatus(jobId, next);
    }
  };

  const handleConfirmCompletion = () => {
    if (!completeJobId) return;

    setIsCompleting(true);
    setTimeout(() => {
      updateJobStatus(completeJobId, 'Repair Completed');
      setIsCompleting(false);
      setCompleteJobId(null);
    }, 1500);
  };

  const handleNavigateGPS = (address) => {
    alert(`GPS NAVIGATION SIMULATOR: Redirecting to route maps towards ${address || 'breakdown coordinates'}. Route optimized via Highway 101.`);
  };

  const handleDialPhone = (phone) => {
    alert(`DIAL SIMULATOR: Calling customer at ${phone || '+1 (505) 555-1212'}...`);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col gap-1.5 text-left">
        <h1 className="font-display font-black text-secondary-800 text-3xl">Active Dispatch Jobs</h1>
        <p className="text-secondary-500 text-sm">Track dispatcher tickets currently accepted and adjust SLA tracking steps.</p>
      </div>

      {(!activeJobs || activeJobs.length === 0) ? (
        <EmptyState
          title="No Active Jobs Right Now"
          description="You are currently not servicing any active breakdown requests. Stay online in Availability to accept incoming requests."
          actionText="View Incoming Queue"
          onAction={() => navigate('/mechanic/requests')}
          icon={FaCarCrash}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Active Job Cards Lists (2/3 col) */}
          <div className="lg:col-span-2 space-y-5">
            {(activeJobs || []).map((job) => {
              const nextStatus = getNextStatus(job.status);
              const statusIdx = statusChain.indexOf(job.status);

              return (
                <div
                  key={job.id}
                  className="bg-white border border-secondary-200/60 rounded-3xl p-6 shadow-sm space-y-6 text-left"
                >
                  {/* Card Header info */}
                  <div className="flex justify-between items-start gap-4 pb-4 border-b border-secondary-100">
                    <div>
                      <span className="text-[9px] font-black uppercase bg-primary-100 text-primary-750 px-2.5 py-0.5 rounded font-display tracking-wider">
                        {job.status}
                      </span>
                      <h3 className="font-display font-black text-secondary-800 text-base mt-2">
                        {job.breakdownType} (ID: {job.id})
                      </h3>
                      <p className="text-xs font-semibold text-secondary-400 mt-0.5">Vehicle: {job.vehicle}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-extrabold text-secondary-800">${job.serviceCharge.toFixed(2)}</p>
                      <p className="text-[10px] text-secondary-400 font-bold mt-1">ETA: {job.eta}</p>
                    </div>
                  </div>

                  {/* Customer Brief row */}
                  <div className="flex justify-between items-center gap-4 py-1 text-xs font-semibold text-secondary-650">
                    <div>
                      <p className="text-[10px] text-secondary-400 uppercase tracking-widest font-display">Client</p>
                      <p className="text-secondary-800 font-extrabold mt-0.5">{job.customerName}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleDialPhone(job.customerPhone)}
                        title="Call Customer"
                        className="p-2.5 bg-secondary-50 text-secondary-600 hover:text-secondary-800 hover:bg-secondary-100 border border-secondary-200 rounded-xl transition-all cursor-pointer"
                      >
                        <FaPhoneAlt size={12} />
                      </button>
                      <button
                        onClick={() => navigate('/mechanic/chat')}
                        title="Chat System"
                        className="p-2.5 bg-secondary-50 text-secondary-600 hover:text-secondary-800 hover:bg-secondary-100 border border-secondary-200 rounded-xl transition-all cursor-pointer"
                      >
                        <FaComments size={12} />
                      </button>
                    </div>
                  </div>

                  {/* Status Progress flow line */}
                  <div className="py-2">
                    <p className="text-[10px] text-secondary-400 uppercase tracking-widest font-display mb-3">Progress Timeline</p>
                    <div className="grid grid-cols-5 gap-1.5 text-center text-[9px] font-bold">
                      {(statusChain || []).map((step, idx) => {
                        const isDone = idx <= statusIdx;
                        const isActive = idx === statusIdx;
                        return (
                          <div key={step} className="space-y-1.5">
                            <div className={`h-1.5 rounded-full transition-all duration-300 ${
                              isDone ? 'bg-primary-500 shadow-xs shadow-primary-500/20' : 'bg-secondary-200'
                            } ${isActive ? 'ring-2 ring-primary-500/30' : ''}`} />
                            <span className={isDone ? 'text-secondary-800 font-extrabold' : 'text-secondary-400 font-medium'}>
                              {step}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Action Buttons panel */}
                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <Button
                      variant="outline"
                      onClick={() => handleNavigateGPS(job.distance)}
                      icon={FaRoute}
                      className="text-xs bg-white py-2 flex-1 justify-center"
                    >
                      Navigate GPS
                    </Button>
                    
                    {nextStatus && (
                      <Button
                        variant="primary"
                        onClick={() => handleUpdateStatus(job.id, job.status)}
                        icon={FaArrowRight}
                        className="text-xs py-2 flex-1 justify-center"
                      >
                        Move to {nextStatus}
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Side Info details card (1/3 col) */}
          <div className="space-y-6">
            {activeJobs[0] && <CustomerTracker job={activeJobs[0]} />}
            <Card title="Active Case Diagnostics" subtitle="Notes & specifications">
              {activeJobs[0] ? (
                <div className="space-y-4 text-xs text-secondary-500 font-semibold text-left">
                  <div className="space-y-1">
                    <p className="text-[10px] text-secondary-400 uppercase tracking-widest font-display">Notes</p>
                    <p className="text-secondary-750 leading-relaxed bg-secondary-50 p-3 border border-secondary-200 rounded-xl">
                      {activeJobs[0].notes}
                    </p>
                  </div>

                  <div className="space-y-1.5 border-t border-secondary-50 pt-3">
                    <p className="text-[10px] text-secondary-400 uppercase tracking-widest font-display">Contract Fees</p>
                    <div className="space-y-1">
                      <div className="flex justify-between">
                        <span>Base callout service</span>
                        <span className="text-secondary-800 font-bold">$85.00</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Specialty labor fee</span>
                        <span className="text-secondary-800 font-bold">${(activeJobs[0].serviceCharge - 85).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between border-t border-secondary-200 pt-1.5 font-bold">
                        <span className="text-secondary-855">Total Contract Charge</span>
                        <span className="text-primary-600">${activeJobs[0].serviceCharge.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-secondary-400 py-4 font-semibold text-center">No active diagnostics logs.</p>
              )}
            </Card>
          </div>
        </div>
      )}

      {/* Completion confirmation modal */}
      <ConfirmationModal
        isOpen={completeJobId !== null}
        onClose={() => setCompleteJobId(null)}
        onConfirm={handleConfirmCompletion}
        title="Resolve and Complete Rescue Service?"
        message="Please verify that the vehicle repair or towing is finished. Completing this ticket closes active tracking for the customer, logs the transaction to history, and logs the service fee as settled in your earnings ledger."
        confirmText="Confirm Resolution"
        cancelText="Cancel"
        variant="primary"
        isLoading={isCompleting}
      />
    </div>
  );
};

export default ActiveJobs;
