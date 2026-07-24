import React from 'react';
import { FaTimes, FaUndo, FaStar } from 'react-icons/fa';
import Button from '../Button';

/**
 * Reusable Global Filters Sidebar/Drawer panel
 */
const GlobalFilters = ({
  filters = {},
  onChange,
  onReset,
  vehicles = [],
  services = [
    'Breakdown Repair',
    'Towing',
    'Flat Tyre',
    'Battery Jump Start',
    'Fuel Delivery',
    'Lockout Assistance'
  ],
  statuses = ['Completed', 'Pending', 'Cancelled', 'Active']
}) => {
  
  const handleCheckboxChange = (group, itemValue) => {
    const currentList = filters[group] || [];
    const updatedList = currentList.includes(itemValue)
      ? currentList.filter((x) => x !== itemValue)
      : [...currentList, itemValue];
      
    onChange({ ...filters, [group]: updatedList });
  };

  const handleValueChange = (field, val) => {
    onChange({ ...filters, [field]: val });
  };

  return (
    <div className="bg-white border border-secondary-200/60 rounded-2xl p-5 space-y-6 text-left shadow-sm">
      
      {/* Header */}
      <div className="flex justify-between items-center pb-3 border-b border-secondary-100">
        <h4 className="font-display font-black text-secondary-800 text-xs uppercase tracking-wider">
          Filter Options
        </h4>
        <button
          onClick={onReset}
          title="Reset all filters"
          className="text-[10px] font-bold text-primary-500 hover:text-primary-600 flex items-center gap-1 cursor-pointer"
        >
          <FaUndo size={9} /> Reset
        </button>
      </div>

      <div className="space-y-5">
        {/* Status Filter group */}
        {statuses.length > 0 && (
          <div className="space-y-2">
            <h5 className="text-[10px] font-bold text-secondary-400 uppercase tracking-widest font-display">
              Status
            </h5>
            <div className="space-y-1.5 pt-0.5">
              {statuses.map((st) => {
                const checked = (filters.status || []).includes(st);
                return (
                  <label key={st} className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-secondary-600 hover:text-secondary-800">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleCheckboxChange('status', st)}
                      className="h-3.5 w-3.5 rounded border-secondary-300 text-primary-600 focus:ring-primary-500 cursor-pointer"
                    />
                    <span>{st}</span>
                  </label>
                );
              })}
            </div>
          </div>
        )}

        {/* Vehicles Filter group */}
        {vehicles.length > 0 && (
          <div className="space-y-2 border-t border-secondary-100 pt-4">
            <h5 className="text-[10px] font-bold text-secondary-400 uppercase tracking-widest font-display">
              Vehicle
            </h5>
            <div className="space-y-1.5 pt-0.5">
              {vehicles.map((v) => {
                const label = `${v.brand} ${v.model}`;
                const checked = (filters.vehicleId || []).includes(v.id);
                return (
                  <label key={v.id} className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-secondary-600 hover:text-secondary-800">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleCheckboxChange('vehicleId', v.id)}
                      className="h-3.5 w-3.5 rounded border-secondary-300 text-primary-600 focus:ring-primary-500 cursor-pointer"
                    />
                    <span>{label}</span>
                  </label>
                );
              })}
            </div>
          </div>
        )}

        {/* Service Type Filter group */}
        {services.length > 0 && (
          <div className="space-y-2 border-t border-secondary-100 pt-4">
            <h5 className="text-[10px] font-bold text-secondary-400 uppercase tracking-widest font-display">
              Service Type
            </h5>
            <div className="space-y-1.5 pt-0.5">
              {services.map((srv) => {
                const checked = (filters.serviceType || []).includes(srv);
                return (
                  <label key={srv} className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-secondary-600 hover:text-secondary-800">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleCheckboxChange('serviceType', srv)}
                      className="h-3.5 w-3.5 rounded border-secondary-300 text-primary-600 focus:ring-primary-500 cursor-pointer"
                    />
                    <span>{srv}</span>
                  </label>
                );
              })}
            </div>
          </div>
        )}

        {/* Date fields */}
        <div className="space-y-2.5 border-t border-secondary-100 pt-4 text-xs font-semibold text-secondary-500">
          <h5 className="text-[10px] font-bold text-secondary-400 uppercase tracking-widest font-display">
            Date Interval
          </h5>
          <div className="grid grid-cols-1 gap-2 pt-0.5">
            <div className="space-y-1">
              <span className="text-[10px] text-secondary-400">Start Date</span>
              <input
                type="date"
                value={filters.startDate || ''}
                onChange={(e) => handleValueChange('startDate', e.target.value)}
                className="w-full rounded-lg px-2.5 py-1.5 bg-white border border-secondary-200 text-xs focus:outline-none focus-ring text-secondary-800 font-bold"
              />
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-secondary-400">End Date</span>
              <input
                type="date"
                value={filters.endDate || ''}
                onChange={(e) => handleValueChange('endDate', e.target.value)}
                className="w-full rounded-lg px-2.5 py-1.5 bg-white border border-secondary-200 text-xs focus:outline-none focus-ring text-secondary-800 font-bold"
              />
            </div>
          </div>
        </div>

        {/* Rating Minimum */}
        <div className="space-y-2 border-t border-secondary-100 pt-4">
          <h5 className="text-[10px] font-bold text-secondary-400 uppercase tracking-widest font-display">
            Min Rating
          </h5>
          <div className="flex items-center gap-1.5 pt-0.5">
            {[1, 2, 3, 4, 5].map((star) => {
              const selected = star <= (filters.minRating || 0);
              return (
                <button
                  key={star}
                  type="button"
                  onClick={() => handleValueChange('minRating', star === filters.minRating ? 0 : star)}
                  className="text-base text-amber-500 focus:outline-none hover:scale-110 transition-transform cursor-pointer"
                >
                  <FaStar fill={selected ? '#f59e0b' : 'none'} stroke="#f59e0b" strokeWidth={selected ? 0 : 25} />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlobalFilters;
