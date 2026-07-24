import React from 'react';

/**
 * Reusable animated skeleton loader components
 */
export const SkeletonPulse = ({ className = '', ...props }) => (
  <div
    className={`animate-pulse bg-slate-700/50 rounded ${className}`}
    {...props}
  />
);

export const TextSkeleton = ({ lines = 3, className = '' }) => (
  <div className={`space-y-2.5 ${className}`}>
    {Array.from({ length: lines }).map((_, i) => (
      <SkeletonPulse
        key={i}
        className="h-4"
        style={{ width: i === lines - 1 ? '70%' : '100%' }}
      />
    ))}
  </div>
);

export const CardSkeleton = () => (
  <div className="bg-slate-800 border border-slate-700 p-5 rounded-2xl space-y-4">
    <div className="flex items-center space-x-3">
      <SkeletonPulse className="w-12 h-12 rounded-full" />
      <div className="space-y-2 flex-1">
        <SkeletonPulse className="h-4 w-1/3" />
        <SkeletonPulse className="h-3 w-1/4" />
      </div>
    </div>
    <TextSkeleton lines={2} />
    <SkeletonPulse className="h-10 w-full rounded-xl" />
  </div>
);

export const TableSkeleton = ({ rows = 5, cols = 4 }) => (
  <div className="w-full space-y-4">
    <div className="flex space-x-4 border-b border-slate-700 pb-3">
      {Array.from({ length: cols }).map((_, i) => (
        <SkeletonPulse key={i} className="h-5 flex-1" />
      ))}
    </div>
    {Array.from({ length: rows }).map((_, r) => (
      <div key={r} className="flex space-x-4 py-2">
        {Array.from({ length: cols }).map((_, c) => (
          <SkeletonPulse key={c} className="h-4 flex-1" />
        ))}
      </div>
    ))}
  </div>
);

export const DashboardSkeleton = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="bg-slate-800 border border-slate-700 p-4 rounded-xl space-y-3">
          <SkeletonPulse className="h-3 w-1/3" />
          <SkeletonPulse className="h-8 w-1/2" />
        </div>
      ))}
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2 bg-slate-800 border border-slate-700 p-5 rounded-2xl">
        <SkeletonPulse className="h-6 w-1/4 mb-4" />
        <TableSkeleton rows={4} cols={4} />
      </div>
      <div className="bg-slate-800 border border-slate-700 p-5 rounded-2xl space-y-4">
        <SkeletonPulse className="h-6 w-1/3" />
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex justify-between items-center">
            <SkeletonPulse className="h-4 w-1/2" />
            <SkeletonPulse className="h-4 w-12" />
          </div>
        ))}
      </div>
    </div>
  </div>
);
