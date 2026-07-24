import React from 'react';
import { FaCheckCircle, FaDotCircle, FaRegCircle } from 'react-icons/fa';

/**
 * Reusable Timeline Component showing step progression
 */
const Timeline = ({ steps = [], currentStatus, layout = 'vertical' }) => {
  const currentIdx = steps.indexOf(currentStatus);

  const getStepIcon = (idx) => {
    if (idx < currentIdx) {
      return <FaCheckCircle className="text-emerald-500 shrink-0 bg-white" size={18} />;
    } else if (idx === currentIdx) {
      return (
        <span className="relative flex h-5 w-5 shrink-0 items-center justify-center bg-white">
          <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-primary-400 opacity-75" />
          <FaDotCircle className="text-primary-600 relative" size={18} />
        </span>
      );
    } else {
      return <FaRegCircle className="text-secondary-300 shrink-0 bg-white" size={18} />;
    }
  };

  const getStepTextClass = (idx) => {
    if (idx < currentIdx) return 'text-emerald-600 font-semibold';
    if (idx === currentIdx) return 'text-secondary-800 font-extrabold text-sm';
    return 'text-secondary-400 font-medium';
  };

  if (layout === 'horizontal') {
    return (
      <div className="w-full flex items-center justify-between gap-2 overflow-x-auto pb-4">
        {steps.map((step, idx) => {
          const isLast = idx === steps.length - 1;
          const isCompleted = idx < currentIdx;
          return (
            <div key={step} className="flex-1 flex items-center">
              <div className="flex flex-col items-center text-center shrink-0">
                {getStepIcon(idx)}
                <span className={`text-[10px] mt-1.5 whitespace-nowrap font-display ${getStepTextClass(idx)}`}>
                  {step}
                </span>
              </div>
              {!isLast && (
                <div
                  className={`h-0.5 w-full mx-2 transition-colors duration-500 ${
                    isCompleted ? 'bg-emerald-500' : 'bg-secondary-200'
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    );
  }

  // Vertical layout
  return (
    <div className="relative pl-1">
      {/* Connector Line */}
      <div className="absolute left-3.5 top-2.5 bottom-2.5 w-[2px] bg-secondary-200" />

      <div className="space-y-6">
        {steps.map((step, idx) => {
          const isCompleted = idx < currentIdx;
          const isCurrent = idx === currentIdx;
          
          return (
            <div key={step} className="relative flex gap-4 items-start">
              {/* Connector Highlight Line */}
              {idx < steps.length - 1 && isCompleted && (
                <div className="absolute left-3.5 top-6 h-6 w-[2px] bg-emerald-500 z-10" />
              )}
              
              <div className="z-10 mt-0.5">{getStepIcon(idx)}</div>
              <div className="space-y-0.5 flex-1">
                <p className={`text-xs font-display ${getStepTextClass(idx)}`}>
                  {step}
                </p>
                {isCurrent && (
                  <p className="text-[10px] text-secondary-500 leading-tight">
                    {step === 'Request Sent' && 'Waiting for mechanic to accept...'}
                    {step === 'Accepted' && 'Mechanic has accepted your rescue request.'}
                    {step === 'Mechanic On The Way' && 'Responder is traveling to your location.'}
                    {step === 'Arrived' && 'Mechanic is on site and assessing the vehicle.'}
                    {step === 'Service Started' && 'Repairs are actively in progress.'}
                    {step === 'Service Completed' && 'Repairs done. Ready to review and submit rating!'}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Timeline;
