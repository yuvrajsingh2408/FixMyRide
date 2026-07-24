import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMechanic } from '../../context/MechanicContext';
import Card from '../../components/Card';
import Button from '../../components/Button';
import EmptyState from '../../components/EmptyState';
import { FaCheck, FaTimes, FaMapMarkerAlt, FaCar, FaClock, FaDollarSign, FaInfoCircle, FaExclamationCircle } from 'react-icons/fa';

const IncomingRequests = () => {
  const { incomingRequests, acceptRequest, rejectRequest } = useMechanic();
  const navigate = useNavigate();
  const [selectedRequest, setSelectedRequest] = useState(null);

  const handleAccept = (req) => {
    acceptRequest(req);
    // Navigate to active jobs page
    navigate('/mechanic/jobs');
  };

  const getEmergencyBadgeColor = (level) => {
    switch (level) {
      case 'High':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'Medium':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Low':
      default:
        return 'bg-blue-50 text-blue-700 border-blue-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col gap-1.5 text-left">
        <h1 className="font-display font-black text-secondary-800 text-3xl">Incoming Request Desk</h1>
        <p className="text-secondary-500 text-sm">Review dispatch calls sent from vehicle breakdowns nearby.</p>
      </div>

      {incomingRequests.length === 0 ? (
        <EmptyState
          title="No Incoming Request Calls"
          description="Everything is quiet. As soon as customers flag road emergency assistance calls in your service zone, they will show up here."
          icon={FaInfoCircle}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Requests Lists (2/3 cols) */}
          <div className="md:col-span-2 space-y-4">
            {(incomingRequests || []).map((req) => (
              <div
                key={req.id}
                className="p-5 bg-white border border-secondary-200/60 rounded-3xl shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row justify-between gap-5 text-left"
              >
                <div className="space-y-3 flex-1 min-w-0">
                  
                  {/* Category header */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`text-[9px] font-black uppercase border px-2 py-0.5 rounded font-display tracking-wider ${getEmergencyBadgeColor(req.emergencyLevel)}`}>
                      {req.emergencyLevel} Priority
                    </span>
                    <span className="text-[10px] text-secondary-400 font-bold">ID: {req.id}</span>
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-sm font-extrabold text-secondary-800 font-display leading-tight">{req.customerName}</h4>
                    <p className="text-xs font-bold text-primary-650 flex items-center gap-1.5">
                      <FaCar className="shrink-0" size={12} />
                      <span>{req.breakdownType} ({req.vehicle})</span>
                    </p>
                  </div>

                  {/* Metadata fields row */}
                  <div className="grid grid-cols-3 gap-2 pt-1 text-[11px] font-bold text-secondary-500">
                    <div className="flex items-center gap-1.5">
                      <FaMapMarkerAlt className="text-secondary-400 shrink-0" size={11} />
                      <span className="truncate">{req.distance} away</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <FaClock className="text-secondary-400 shrink-0" size={11} />
                      <span className="truncate">ETA: {req.eta}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <FaDollarSign className="text-secondary-400 shrink-0" size={11} />
                      <span className="truncate">Charge: ${req.serviceCharge}</span>
                    </div>
                  </div>
                </div>

                {/* Actions stack */}
                <div className="flex sm:flex-col justify-end gap-2.5 items-stretch shrink-0 self-center w-full sm:w-auto">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleAccept(req)}
                    icon={FaCheck}
                    className="text-xs py-2 w-full"
                  >
                    Accept
                  </Button>
                  <div className="flex gap-2">
                    <button
                      onClick={() => rejectRequest(req.id)}
                      title="Decline Dispatch"
                      className="flex-1 p-2 bg-rose-50 text-rose-600 hover:bg-rose-100/70 border border-rose-200/50 rounded-xl transition-all flex items-center justify-center cursor-pointer"
                    >
                      <FaTimes size={13} />
                    </button>
                    <button
                      onClick={() => setSelectedRequest(req)}
                      title="View Notes"
                      className="flex-1 p-2 bg-secondary-50 text-secondary-650 hover:bg-secondary-100 border border-secondary-200 rounded-xl transition-all flex items-center justify-center cursor-pointer"
                    >
                      <FaInfoCircle size={13} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Details Overlay (1/3 cols) */}
          <div className="space-y-6">
            <Card title="Callout Notes" subtitle="Emergency details panel">
              {selectedRequest ? (
                <div className="space-y-5 text-xs text-secondary-500 font-semibold text-left">
                  <div className="space-y-1">
                    <p className="text-[10px] text-secondary-400 uppercase tracking-widest font-display">Target Customer</p>
                    <p className="text-secondary-800 font-black">{selectedRequest.customerName}</p>
                  </div>

                  <div className="space-y-1 border-t border-secondary-50 pt-2.5">
                    <p className="text-[10px] text-secondary-400 uppercase tracking-widest font-display">Vehicle Registration</p>
                    <p className="text-secondary-800 font-bold">{selectedRequest.vehicle} ({selectedRequest.vehicleNumber})</p>
                  </div>

                  <div className="space-y-1 border-t border-secondary-50 pt-2.5">
                    <p className="text-[10px] text-secondary-400 uppercase tracking-widest font-display">Diagnostic Details</p>
                    <p className="text-secondary-600 leading-relaxed bg-secondary-50 p-3 border border-secondary-200/60 rounded-xl">
                      "Customer flagged a roadside {selectedRequest.breakdownType} incident. Located on shoulder line. Requested immediate mobile mechanic dispatch. Flat pricing of ${selectedRequest.serviceCharge} confirmed."
                    </p>
                  </div>

                  <Button
                    variant="primary"
                    className="w-full text-xs py-2.5 mt-2"
                    onClick={() => handleAccept(selectedRequest)}
                    icon={FaCheck}
                  >
                    Accept This Call
                  </Button>
                </div>
              ) : (
                <p className="text-xs text-secondary-400 font-semibold py-8 text-center">
                  Select a request ticket description to view incident notes.
                </p>
              )}
            </Card>
          </div>
        </div>
      )}
    </div>
  );
};

export default IncomingRequests;
