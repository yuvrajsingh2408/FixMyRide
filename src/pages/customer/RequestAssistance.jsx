import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCustomer } from '../../context/CustomerContext';
import Card from '../../components/Card';
import InputField from '../../components/InputField';
import Button from '../../components/Button';
import { FaMapMarkerAlt, FaCar, FaExclamationCircle, FaDollarSign, FaClock } from 'react-icons/fa';

const RequestAssistance = () => {
  const { vehicles, createRequest, activeBooking } = useCustomer();
  const navigate = useNavigate();

  // Redirect to booking summary if they already have an active request ongoing
  useEffect(() => {
    if (activeBooking) {
      if (activeBooking.status === 'Request Sent') {
        navigate('/customer/mechanics');
      } else {
        navigate('/customer/booking-summary');
      }
    }
  }, [activeBooking, navigate]);

  // Form states
  const [vehicleId, setVehicleId] = useState(vehicles[0]?.id || '');
  const [location, setLocation] = useState('');
  const [breakdownType, setBreakdownType] = useState('Breakdown Repair');
  const [description, setDescription] = useState('');
  const [emergencyLevel, setEmergencyLevel] = useState('Medium');
  
  // Validation errors
  const [errors, setErrors] = useState({});
  const [locating, setLocating] = useState(false);

  // Dynamic Estimation Rates based on selection
  const serviceRates = {
    'Breakdown Repair': { cost: 150, eta: '12-15' },
    'Towing': { cost: 200, eta: '15-20' },
    'Flat Tyre': { cost: 80, eta: '10-12' },
    'Battery Jump Start': { cost: 90, eta: '8-10' },
    'Fuel Delivery': { cost: 60, eta: '8-10' },
    'Lockout Assistance': { cost: 100, eta: '12-15' }
  };

  const currentRate = serviceRates[breakdownType] || { cost: 120, eta: '15' };

  // Mock location detect handler
  const handleLocateMe = () => {
    setLocating(true);
    setTimeout(() => {
      setLocation('742 Evergreen Terrace, Springfield');
      setLocating(false);
      if (errors.location) {
        setErrors((prev) => ({ ...prev, location: '' }));
      }
    }, 1200);
  };

  const handleInputChange = (field, val) => {
    if (field === 'location') setLocation(val);
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const errs = {};
    if (!vehicleId) errs.vehicleId = 'Please select a vehicle. Register one first if empty.';
    if (!location.trim()) errs.location = 'Breakdown location is required.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    createRequest({
      vehicleId,
      location,
      breakdownType,
      description,
      emergencyLevel
    });

    navigate('/customer/mechanics');
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col gap-1.5">
        <h1 className="font-display font-black text-secondary-800 text-3xl">Request Assistance</h1>
        <p className="text-secondary-500 text-sm">Tell us your location and issue. FixMyRide dispatches online local workshops instantly.</p>
      </div>

      {vehicles.length === 0 ? (
        <Card title="No Coverage Vehicles Registered" className="border-red-200">
          <div className="text-center py-6 space-y-4">
            <FaCar size={40} className="text-red-400 mx-auto" />
            <div>
              <h4 className="font-display font-bold text-secondary-800 text-sm">No vehicles found in garage</h4>
              <p className="text-xs text-secondary-400 mt-1 max-w-sm mx-auto">
                You must add at least one vehicle to your account profile before requesting emergency roadside dispatch services.
              </p>
            </div>
            <Link to="/customer/vehicles/add">
              <Button variant="primary">Register a Vehicle</Button>
            </Link>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form fields (2/3 cols) */}
          <div className="lg:col-span-2">
            <Card
              title="Breakdown Report Form"
              subtitle="Submit breakdown emergency details"
              className={emergencyLevel === 'Critical' ? 'border-red-300 ring-1 ring-red-100' : ''}
            >
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Vehicle Selection dropdown */}
                <div className="flex flex-col w-full gap-1.5">
                  <label className="text-xs font-semibold text-secondary-700 tracking-wide font-display">
                    Select Covered Vehicle <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={vehicleId}
                    onChange={(e) => handleInputChange('vehicleId', e.target.value)}
                    className={`w-full rounded-xl py-2.5 px-4 bg-white border text-sm text-secondary-800 focus:outline-none focus-ring ${errors.vehicleId ? 'border-red-500' : 'border-secondary-200'}`}
                  >
                    {(vehicles || []).map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.brand} {v.model} ({v.registrationNumber})
                      </option>
                    ))}
                  </select>
                  {errors.vehicleId && <p className="text-xs text-red-500 font-semibold">{errors.vehicleId}</p>}
                </div>

                {/* Location with grab helper */}
                <div className="flex flex-col w-full gap-1.5">
                  <label className="text-xs font-semibold text-secondary-700 tracking-wide font-display">
                    Current Location <span className="text-red-500">*</span>
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-secondary-400">
                        <FaMapMarkerAlt size={14} />
                      </span>
                      <input
                        type="text"
                        placeholder="Street, landmark, city or coordinates"
                        value={location}
                        onChange={(e) => handleInputChange('location', e.target.value)}
                        className={`w-full rounded-xl py-2.5 pl-10 pr-4 bg-white border text-sm text-secondary-800 transition-all focus:outline-none focus-ring ${errors.location ? 'border-red-500' : 'border-secondary-200'}`}
                      />
                    </div>
                    <Button
                      variant="outline"
                      type="button"
                      onClick={handleLocateMe}
                      isLoading={locating}
                      className="text-xs px-4 bg-white shrink-0"
                    >
                      Locate Me
                    </Button>
                  </div>
                  {errors.location && <p className="text-xs text-red-500 font-semibold">{errors.location}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Breakdown Type */}
                  <div className="flex flex-col w-full gap-1.5">
                    <label className="text-xs font-semibold text-secondary-700 tracking-wide font-display">
                      Breakdown Type
                    </label>
                    <select
                      value={breakdownType}
                      onChange={(e) => setBreakdownType(e.target.value)}
                      className="w-full rounded-xl py-2.5 px-4 bg-white border border-secondary-200 text-sm text-secondary-800 focus:outline-none focus-ring"
                    >
                      <option value="Breakdown Repair">Breakdown Repair</option>
                      <option value="Towing">Towing / Flatbed</option>
                      <option value="Flat Tyre">Flat Tyre Replacement</option>
                      <option value="Battery Jump Start">Battery Jump Start</option>
                      <option value="Fuel Delivery">Fuel Delivery</option>
                      <option value="Lockout Assistance">Lockout Assistance</option>
                    </select>
                  </div>

                  {/* Priority Level */}
                  <div className="flex flex-col w-full gap-1.5">
                    <label className="text-xs font-semibold text-secondary-700 tracking-wide font-display">
                      Emergency Level
                    </label>
                    <select
                      value={emergencyLevel}
                      onChange={(e) => setEmergencyLevel(e.target.value)}
                      className="w-full rounded-xl py-2.5 px-4 bg-white border border-secondary-200 text-sm text-secondary-800 focus:outline-none focus-ring"
                    >
                      <option value="Low">Low (Safe parking spot)</option>
                      <option value="Medium">Medium (Blocked lane / minor delay)</option>
                      <option value="Critical">Critical (Highway lane / immediate danger)</option>
                    </select>
                  </div>
                </div>

                {/* Notes */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-secondary-700 tracking-wide font-display">
                    Problem Description / Extra Context
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full rounded-xl py-2.5 px-4 bg-white border border-secondary-200 text-sm text-secondary-800 focus:outline-none focus-ring min-h-[100px]"
                    placeholder="Provide details (e.g. key snapped in ignition, flat tyre is rear right, steam from hood)"
                  />
                </div>

                {/* Critical Danger warning segment */}
                {emergencyLevel === 'Critical' && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex gap-3 text-red-800">
                    <FaExclamationCircle size={18} className="shrink-0 mt-0.5" />
                    <div>
                      <h5 className="text-xs font-extrabold font-display">High Priority Safety Notice</h5>
                      <p className="text-[10px] text-red-700 mt-0.5 leading-relaxed">
                        If you are stopped in a dangerous motorway lane, exit the vehicle immediately, stand behind the barrier, and turn on emergency hazard indicators.
                      </p>
                    </div>
                  </div>
                )}

                <div className="pt-2 border-t border-secondary-100 flex justify-end">
                  <Button type="submit" variant="primary" className="w-full sm:w-auto">
                    Search Nearby Responders
                  </Button>
                </div>
              </form>
            </Card>
          </div>

          {/* Pricing Estimation Cards (1/3 cols) */}
          <div className="space-y-6">
            <Card title="Fee Estimations" subtitle="FixMyRide Standard Rates">
              <div className="space-y-4">
                <p className="text-[11px] text-secondary-400 leading-normal">
                  Estimates are computed base callout fees. Final invoices are subject to parts replacement costs.
                </p>

                <div className="space-y-3 pt-3 border-t border-secondary-100 font-semibold">
                  <div className="flex justify-between items-center text-xs">
                    <span className="flex items-center gap-1.5 text-secondary-500">
                      <FaDollarSign className="text-primary-500" />
                      Base Callout Fee
                    </span>
                    <span className="text-secondary-800 font-black text-sm">${currentRate.cost}</span>
                  </div>
                  
                  <div className="flex justify-between items-center text-xs">
                    <span className="flex items-center gap-1.5 text-secondary-500">
                      <FaClock className="text-primary-500" />
                      Estimated Arrival
                    </span>
                    <span className="text-secondary-800 font-black text-sm">{currentRate.eta} mins</span>
                  </div>
                </div>

                <div className="p-3 bg-secondary-50 border border-secondary-100 rounded-xl mt-2 text-[10px] text-secondary-400 font-medium leading-relaxed">
                  ✓ Base towing benefits up to 15 miles are included free for premium accounts.
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
};

export default RequestAssistance;
