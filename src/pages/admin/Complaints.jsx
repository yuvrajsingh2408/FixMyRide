import React from 'react';
import { useAdmin } from '../../context/AdminContext';
import Card from '../../components/Card';
import Button from '../../components/Button';
import StatusBadge from '../../components/StatusBadge';
import EmptyState from '../../components/EmptyState';
import { FaExclamationTriangle, FaCheck, FaArrowUp, FaTimes } from 'react-icons/fa';

const Complaints = () => {
  const { complaints, resolveComplaint, escalateComplaint, closeComplaint } = useAdmin();

  const getPriorityColor = (prio) => {
    switch (prio) {
      case 'High':
        return 'bg-red-50 text-red-700 border-red-250';
      case 'Medium':
        return 'bg-amber-50 text-amber-700 border-amber-250';
      case 'Low':
      default:
        return 'bg-blue-50 text-blue-700 border-blue-250';
    }
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col gap-1.5 text-left">
        <h1 className="font-display font-black text-secondary-800 text-3xl">Customer Complaints</h1>
        <p className="text-secondary-500 text-sm">Review filed incident complaints regarding dispatch delays, billing conflicts, or technician behavior.</p>
      </div>

      {complaints.length === 0 ? (
        <EmptyState
          title="No Platform Complaints"
          description="Everything is running smoothly! Customer support desks have cleared all incident tickets."
          icon={FaCheck}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {(complaints || []).map((cmp) => (
            <div
              key={cmp.id}
              className="bg-white border border-secondary-200/60 rounded-3xl p-5 shadow-xs flex flex-col justify-between gap-5"
            >
              <div className="space-y-3.5">
                {/* Meta header */}
                <div className="flex justify-between items-center gap-2">
                  <span className="text-[10px] text-secondary-400 font-bold font-sans">ID: {cmp.id}</span>
                  <span className={`text-[9px] font-black uppercase border px-2 py-0.5 rounded font-display tracking-wider ${getPriorityColor(cmp.priority)}`}>
                    {cmp.priority} Priority
                  </span>
                </div>

                <div className="space-y-1">
                  <h4 className="text-xs font-black text-secondary-800 font-display leading-tight">{cmp.issueType} Case</h4>
                  <p className="text-[11px] text-secondary-500 font-semibold">
                    Client: <span className="text-secondary-700 font-bold">{cmp.customer}</span>
                  </p>
                  <p className="text-[11px] text-secondary-500 font-semibold">
                    Specialist: <span className="text-secondary-700 font-bold">{cmp.mechanic || 'None (Unassigned)'}</span>
                  </p>
                </div>

                {/* Status line */}
                <div className="pt-1 flex items-center gap-1.5 text-[10px] font-bold text-secondary-400">
                  <span>Current Status:</span>
                  <StatusBadge status={cmp.status} />
                </div>
              </div>

              {/* Actions panel */}
              {cmp.status !== 'Resolved' && cmp.status !== 'Closed' ? (
                <div className="pt-2 border-t border-secondary-100 flex gap-2">
                  <button
                    onClick={() => resolveComplaint(cmp.id)}
                    title="Mark resolved"
                    className="flex-1 py-2 bg-emerald-50 text-emerald-600 hover:bg-emerald-100/70 border border-emerald-200/50 rounded-xl font-bold font-display text-[10px] flex items-center justify-center gap-1 transition-all cursor-pointer"
                  >
                    <FaCheck size={9} /> Resolve
                  </button>
                  {cmp.status !== 'Escalated' && (
                    <button
                      onClick={() => escalateComplaint(cmp.id)}
                      title="Escalate ticket"
                      className="flex-1 py-2 bg-amber-50 text-amber-600 hover:bg-amber-100/70 border border-amber-200/50 rounded-xl font-bold font-display text-[10px] flex items-center justify-center gap-1 transition-all cursor-pointer"
                    >
                      <FaArrowUp size={9} /> Escalate
                    </button>
                  )}
                  <button
                    onClick={() => closeComplaint(cmp.id)}
                    title="Close ticket"
                    className="p-2 bg-rose-50 text-rose-600 hover:bg-rose-100/70 border border-rose-200/50 rounded-xl flex items-center justify-center transition-all cursor-pointer"
                  >
                    <FaTimes size={10} />
                  </button>
                </div>
              ) : (
                <div className="pt-2 border-t border-secondary-50 text-center text-[10px] font-bold text-secondary-400">
                  Case settled and finalized
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Complaints;
