import React from 'react';

/**
 * Reusable Skeleton loader for pages during state loading
 */
const SkeletonLoader = ({ type = 'grid', count = 3 }) => {
  const renderItems = () => {
    switch (type) {
      case 'table':
        return (
          <div className="border border-secondary-200/60 rounded-2xl bg-white overflow-hidden divide-y divide-secondary-100 animate-pulse">
            <div className="bg-secondary-50 h-11 px-6 flex items-center gap-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-4 bg-secondary-200 rounded flex-1" />
              ))}
            </div>
            {Array.from({ length: count }).map((_, idx) => (
              <div key={idx} className="h-14 px-6 flex items-center gap-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="h-3 bg-secondary-100 rounded flex-1" />
                ))}
              </div>
            ))}
          </div>
        );

      case 'details':
        return (
          <div className="bg-white border border-secondary-200/60 rounded-2xl p-6 space-y-6 animate-pulse">
            <div className="flex gap-4 items-center">
              <div className="h-12 w-12 rounded-xl bg-secondary-200" />
              <div className="space-y-2">
                <div className="h-4 w-32 bg-secondary-200 rounded" />
                <div className="h-3 w-48 bg-secondary-100 rounded" />
              </div>
            </div>
            <div className="space-y-3 pt-4 border-t border-secondary-100">
              <div className="h-3 w-full bg-secondary-100 rounded" />
              <div className="h-3 w-5/6 bg-secondary-100 rounded" />
              <div className="h-3 w-4/6 bg-secondary-100 rounded" />
            </div>
          </div>
        );

      case 'grid':
      default:
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
            {Array.from({ length: count }).map((_, idx) => (
              <div key={idx} className="bg-white border border-secondary-200/60 rounded-2xl p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <div className="h-4 w-24 bg-secondary-200 rounded" />
                  <div className="h-6 w-14 bg-secondary-100 rounded-full" />
                </div>
                <div className="space-y-2">
                  <div className="h-3 w-full bg-secondary-100 rounded" />
                  <div className="h-3 w-4/5 bg-secondary-100 rounded" />
                </div>
                <div className="h-9 w-full bg-secondary-100 rounded-xl pt-2" />
              </div>
            ))}
          </div>
        );
    }
  };

  return <>{renderItems()}</>;
};

export default SkeletonLoader;
