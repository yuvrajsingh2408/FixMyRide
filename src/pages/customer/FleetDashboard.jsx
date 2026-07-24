import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaTruck, FaGasPump, FaWrench, FaShieldAlt, FaPlus, FaTrash, FaCheckCircle, FaExclamationTriangle, FaBrain } from 'react-icons/fa';

const FleetDashboard = () => {
  const [vehicles, setVehicles] = useState([]);
  const [analytics, setAnalytics] = useState({
    totalVehicles: 0,
    availableVehicles: 0,
    underMaintenance: 0,
    averageFuel: 100,
    averageOdometer: 0,
    maintenanceAlerts: [],
    insuranceAlerts: []
  });
  
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [predictions, setPredictions] = useState([]);
  const [loadingPredictions, setLoadingPredictions] = useState(false);

  // Form states
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState(new Date().getFullYear());
  const [licensePlate, setLicensePlate] = useState('');
  const [color, setColor] = useState('');
  const [driverName, setDriverName] = useState('');
  const [odometer, setOdometer] = useState(0);
  const [maintenanceDue, setMaintenanceDue] = useState('');
  const [insuranceExpiry, setInsuranceExpiry] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchFleet = async () => {
    try {
      const res = await axios.get('/api/v1/fleet');
      setVehicles(res.data.data || []);
      const analyticsRes = await axios.get('/api/v1/fleet/analytics');
      setAnalytics(analyticsRes.data.data);
    } catch (err) {
      console.error('Failed to load fleet info', err);
    }
  };

  useEffect(() => {
    fetchFleet();
  }, []);

  const handleRegisterVehicle = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await axios.post('/api/v1/fleet', {
        make,
        model,
        year: parseInt(year),
        licensePlate,
        color,
        driverName,
        odometer: parseInt(odometer),
        maintenanceDue,
        insuranceExpiry
      });
      setSuccess('Fleet vehicle registered successfully.');
      fetchFleet();
      
      // Clear form
      setMake('');
      setModel('');
      setLicensePlate('');
      setColor('');
      setDriverName('');
      setOdometer(0);
      setMaintenanceDue('');
      setInsuranceExpiry('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register fleet vehicle');
    }
  };

  const handleDeleteVehicle = async (id) => {
    if (!window.confirm('Are you sure you want to delete this fleet vehicle?')) return;
    try {
      await axios.delete(`/api/v1/fleet/${id}`);
      fetchFleet();
      if (selectedVehicle?._id === id) {
        setSelectedVehicle(null);
        setPredictions([]);
      }
    } catch (err) {
      console.error('Failed to delete fleet vehicle', err);
    }
  };

  const handleInspectAI = async (vehicle) => {
    setSelectedVehicle(vehicle);
    setLoadingPredictions(true);
    try {
      const res = await axios.get(`/api/v1/predictive-maintenance/${vehicle._id}`);
      setPredictions(res.data.data.predictions || []);
    } catch (err) {
      console.error('Failed to retrieve AI predictive analysis', err);
    } finally {
      setLoadingPredictions(false);
    }
  };

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-black text-secondary-800 tracking-tight flex items-center gap-3">
          <FaTruck className="text-orange-500" />
          <span>Enterprise Fleet Manager</span>
        </h1>
        <p className="text-sm font-medium text-secondary-500 mt-1.5">
          Manage multiple business vehicles, driver dispatches, and run predictive maintenance diagnostic simulations.
        </p>
      </div>

      {/* Analytics widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-secondary-400 uppercase tracking-wider">Fleet Size</p>
              <h3 className="text-3xl font-black text-secondary-800 mt-1">{analytics.totalVehicles}</h3>
            </div>
            <div className="p-3 bg-blue-50 text-blue-500 rounded-xl">
              <FaTruck size={20} />
            </div>
          </div>
          <div className="mt-4 text-xs font-semibold text-secondary-500">
            {analytics.availableVehicles} active dispatches available
          </div>
        </div>

        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-secondary-400 uppercase tracking-wider">Under Service</p>
              <h3 className="text-3xl font-black text-secondary-800 mt-1">{analytics.underMaintenance}</h3>
            </div>
            <div className="p-3 bg-amber-50 text-amber-500 rounded-xl">
              <FaWrench size={20} />
            </div>
          </div>
          <div className="mt-4 text-xs font-semibold text-secondary-500">
            Vehicles flagged for mechanical tuning
          </div>
        </div>

        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-secondary-400 uppercase tracking-wider">Avg Fuel Level</p>
              <h3 className="text-3xl font-black text-secondary-800 mt-1">{analytics.averageFuel}%</h3>
            </div>
            <div className="p-3 bg-emerald-50 text-emerald-500 rounded-xl">
              <FaGasPump size={20} />
            </div>
          </div>
          <div className="w-full bg-secondary-100 rounded-full h-1.5 mt-4">
            <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: `${analytics.averageFuel}%` }}></div>
          </div>
        </div>

        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-secondary-400 uppercase tracking-wider">Avg Mileage</p>
              <h3 className="text-3xl font-black text-secondary-800 mt-1">{analytics.averageOdometer.toLocaleString()} mi</h3>
            </div>
            <div className="p-3 bg-purple-50 text-purple-500 rounded-xl">
              <FaShieldAlt size={20} />
            </div>
          </div>
          <div className="mt-4 text-xs font-semibold text-secondary-500">
            Average odometer reading
          </div>
        </div>
      </div>

      {/* Critical Warnings Panel */}
      {(analytics.maintenanceAlerts.length > 0 || analytics.insuranceAlerts.length > 0) && (
        <div className="bg-red-50/50 border border-red-200/80 p-5 rounded-2xl">
          <h4 className="text-sm font-bold text-red-800 flex items-center gap-2 mb-3">
            <FaExclamationTriangle className="text-red-500" />
            <span>Active Fleet Action Warnings ({(analytics?.maintenanceAlerts?.length || 0) + (analytics?.insuranceAlerts?.length || 0)})</span>
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {(analytics?.maintenanceAlerts || []).map(alert => (
              <div key={alert._id} className="bg-white border border-red-100 p-3 rounded-xl flex justify-between items-center shadow-2xs">
                <div>
                  <span className="font-bold text-secondary-800">{alert.vehicle}</span>
                  <span className="ml-2 font-semibold text-secondary-400">({alert.licensePlate})</span>
                </div>
                <span className="font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">Maintenance Due</span>
              </div>
            ))}
            {(analytics?.insuranceAlerts || []).map(alert => (
              <div key={alert._id} className="bg-white border border-red-100 p-3 rounded-xl flex justify-between items-center shadow-2xs">
                <div>
                  <span className="font-bold text-secondary-800">{alert.vehicle}</span>
                  <span className="ml-2 font-semibold text-secondary-400">({alert.licensePlate})</span>
                </div>
                <span className="font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded">Insurance Expired/Expiring</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Grid: Form and Vehicle Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Registration Form */}
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs lg:col-span-1 space-y-6">
          <div>
            <h3 className="text-lg font-black text-secondary-800 flex items-center gap-2">
              <FaPlus className="text-orange-500" />
              <span>Add Fleet Vehicle</span>
            </h3>
            <p className="text-xs text-secondary-400 mt-1">Register new vehicles under your corporate group</p>
          </div>

          {error && <div className="text-xs font-bold text-red-600 bg-red-50 p-3 rounded-xl">{error}</div>}
          {success && <div className="text-xs font-bold text-emerald-600 bg-emerald-50 p-3 rounded-xl">{success}</div>}

          <form onSubmit={handleRegisterVehicle} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider">Make</label>
                <input type="text" value={make} onChange={e => setMake(e.target.value)} required className="w-full mt-1 px-3 py-2 text-sm bg-secondary-50 border border-secondary-200 rounded-xl focus:border-orange-500 focus:outline-none" placeholder="e.g. Ford" />
              </div>
              <div>
                <label className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider">Model</label>
                <input type="text" value={model} onChange={e => setModel(e.target.value)} required className="w-full mt-1 px-3 py-2 text-sm bg-secondary-50 border border-secondary-200 rounded-xl focus:border-orange-500 focus:outline-none" placeholder="e.g. F-150" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider">Year</label>
                <input type="number" value={year} onChange={e => setYear(e.target.value)} required className="w-full mt-1 px-3 py-2 text-sm bg-secondary-50 border border-secondary-200 rounded-xl focus:border-orange-500 focus:outline-none" />
              </div>
              <div>
                <label className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider">License Plate</label>
                <input type="text" value={licensePlate} onChange={e => setLicensePlate(e.target.value)} required className="w-full mt-1 px-3 py-2 text-sm bg-secondary-50 border border-secondary-200 rounded-xl focus:border-orange-500 focus:outline-none" placeholder="XYZ-987" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider">Color</label>
                <input type="text" value={color} onChange={e => setColor(e.target.value)} className="w-full mt-1 px-3 py-2 text-sm bg-secondary-50 border border-secondary-200 rounded-xl focus:border-orange-500 focus:outline-none" placeholder="Black" />
              </div>
              <div>
                <label className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider">Mileage (mi)</label>
                <input type="number" value={odometer} onChange={e => setOdometer(e.target.value)} required className="w-full mt-1 px-3 py-2 text-sm bg-secondary-50 border border-secondary-200 rounded-xl focus:border-orange-500 focus:outline-none" />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider">Assigned Driver</label>
              <input type="text" value={driverName} onChange={e => setDriverName(e.target.value)} className="w-full mt-1 px-3 py-2 text-sm bg-secondary-50 border border-secondary-200 rounded-xl focus:border-orange-500 focus:outline-none" placeholder="John Doe" />
            </div>

            <div>
              <label className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider">Maintenance Due Date</label>
              <input type="date" value={maintenanceDue} onChange={e => setMaintenanceDue(e.target.value)} required className="w-full mt-1 px-3 py-2 text-sm bg-secondary-50 border border-secondary-200 rounded-xl focus:border-orange-500 focus:outline-none" />
            </div>

            <div>
              <label className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider">Insurance Expiry Date</label>
              <input type="date" value={insuranceExpiry} onChange={e => setInsuranceExpiry(e.target.value)} required className="w-full mt-1 px-3 py-2 text-sm bg-secondary-50 border border-secondary-200 rounded-xl focus:border-orange-500 focus:outline-none" />
            </div>

            <button type="submit" className="w-full py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold rounded-xl transition-colors cursor-pointer shadow-sm">
              Register Fleet Vehicle
            </button>
          </form>
        </div>

        {/* Vehicles List Table */}
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs lg:col-span-2 space-y-6 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-black text-secondary-800">Fleet Operations List</h3>
            <p className="text-xs text-secondary-400 mt-1">Select a vehicle to initiate AI predictive maintenance checks</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-secondary-100 text-secondary-400 font-bold uppercase tracking-wider">
                  <th className="pb-3 pl-2">Vehicle</th>
                  <th className="pb-3">License Plate</th>
                  <th className="pb-3">Fuel</th>
                  <th className="pb-3">Driver</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 text-right pr-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {(!vehicles || vehicles.length === 0) ? (
                  <tr>
                    <td colSpan="6" className="text-center py-8 text-secondary-400 font-semibold">
                      No fleet vehicles registered yet.
                    </td>
                  </tr>
                ) : (
                  (vehicles || []).map(v => (
                    <tr key={v._id} className="border-b border-secondary-50 hover:bg-secondary-50/50 transition-colors">
                      <td className="py-4 pl-2 font-bold text-secondary-800">
                        {v.make} {v.model} <span className="font-semibold text-secondary-400">({v.year})</span>
                      </td>
                      <td className="py-4 font-semibold text-secondary-600">{v.licensePlate}</td>
                      <td className="py-4">
                        <span className={`px-2 py-0.5 rounded font-bold ${v.fuelStatus < 20 ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'}`}>
                          {v.fuelStatus}%
                        </span>
                      </td>
                      <td className="py-4 text-secondary-500 font-medium">{v.driverName}</td>
                      <td className="py-4">
                        <span className={`px-2 py-0.5 rounded font-bold ${v.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                          {v.status}
                        </span>
                      </td>
                      <td className="py-4 text-right pr-2 space-x-2">
                        <button onClick={() => handleInspectAI(v)} className="px-2.5 py-1.5 bg-orange-50 text-orange-600 hover:bg-orange-100 rounded-lg font-bold flex-inline items-center gap-1.5 transition-colors cursor-pointer">
                          <FaBrain size={12} className="inline mr-1" />
                          <span>AI Check</span>
                        </button>
                        <button onClick={() => handleDeleteVehicle(v._id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer">
                          <FaTrash size={12} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* AI Predictive maintenance details */}
      {selectedVehicle && (
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs space-y-6">
          <div>
            <h3 className="text-xl font-black text-secondary-800 flex items-center gap-2">
              <FaBrain className="text-orange-500" />
              <span>AI Predictive Failure Diagnostics: {selectedVehicle.make} {selectedVehicle.model} ({selectedVehicle.licensePlate})</span>
            </h3>
            <p className="text-xs text-secondary-400 mt-1">Calculates failure margins based on mileage statistics and breakdown patterns</p>
          </div>

          {loadingPredictions ? (
            <div className="text-center py-8 text-secondary-400 font-semibold flex items-center justify-center gap-2">
              <span className="w-4 h-4 border-2 border-orange-500 border-t-transparent rounded-full animate-spin"></span>
              <span>Running neural prediction matrix...</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {(predictions || []).map((p, idx) => {
                const isCritical = p.riskScore > 65;
                const isWarning = p.riskScore > 35 && p.riskScore <= 65;
                
                return (
                  <div key={idx} className="bg-secondary-50 border border-secondary-200/50 p-4 rounded-xl space-y-3 relative overflow-hidden">
                    <div className="flex justify-between items-start">
                      <h4 className="text-xs font-bold text-secondary-800 uppercase tracking-wide">{p.component}</h4>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${isCritical ? 'bg-red-50 text-red-600' : isWarning ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'}`}>
                        {p.riskScore}% Risk
                      </span>
                    </div>

                    <div className="w-full bg-secondary-200 rounded-full h-1.5">
                      <div className={`h-1.5 rounded-full ${isCritical ? 'bg-red-500' : isWarning ? 'bg-amber-500' : 'bg-emerald-500'}`} style={{ width: `${p.riskScore}%` }}></div>
                    </div>

                    <div className="text-xs space-y-1">
                      <p className="text-secondary-400 font-medium">Life remaining: <span className="font-bold text-secondary-700">{p.remainingLife}</span></p>
                      <p className="text-secondary-400 font-medium">Est Date: <span className="font-bold text-secondary-700">{p.estimatedDate}</span></p>
                      <p className="text-secondary-400 font-medium">Est Cost: <span className="font-bold text-secondary-700">${p.estimatedCost}</span></p>
                    </div>

                    <p className={`text-[10px] font-bold mt-2 ${isCritical ? 'text-red-700' : isWarning ? 'text-amber-700' : 'text-emerald-700'}`}>
                      {p.recommendation}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FleetDashboard;
