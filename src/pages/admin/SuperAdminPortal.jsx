import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaLock, FaGlobe, FaTag, FaTools, FaHistory, FaSlidersH } from 'react-icons/fa';

const SuperAdminPortal = () => {
  const [activeTab, setActiveTab] = useState('pricing');
  const [settings, setSettings] = useState({
    cities: [],
    pricing: {
      baseRate: 50,
      perMileRate: 3.5,
      trafficMultipliers: { Low: 1, Moderate: 1.2, Heavy: 1.5 },
      weatherMultipliers: { Sunny: 1, Rainy: 1.3, Snowy: 1.6 },
      emergencyMultipliers: { Low: 1, Medium: 1.15, High: 1.3, Critical: 1.6 },
      weekendMultiplier: 1.15,
      festivalMultiplier: 1.25,
      nightMultiplier: 1.2
    },
    coupons: [],
    roles: [
      { roleName: 'Customer', permissions: ['create_booking', 'view_history', 'chat_support'] },
      { roleName: 'Mechanic', permissions: ['accept_jobs', 'update_location', 'view_earnings'] },
      { roleName: 'Admin', permissions: ['manage_users', 'view_reports', 'adjust_pricing', 'audit_logs'] }
    ]
  });

  const [auditLogs, setAuditLogs] = useState([]);
  const [newCity, setNewCity] = useState('');
  
  // Coupon Form States
  const [couponCode, setCouponCode] = useState('');
  const [couponType, setCouponType] = useState('Percentage');
  const [couponValue, setCouponValue] = useState(10);
  const [couponExpiry, setCouponExpiry] = useState('');

  // Pricing Form States
  const [baseRate, setBaseRate] = useState(50);
  const [perMileRate, setPerMileRate] = useState(3.5);
  const [weekendMultiplier, setWeekendMultiplier] = useState(1.15);
  const [nightMultiplier, setNightMultiplier] = useState(1.2);

  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const fetchSettings = async () => {
    try {
      const res = await axios.get('/api/v1/superadmin/settings');
      const data = res.data.data;
      setSettings(data);
      setBaseRate(data.pricing.baseRate);
      setPerMileRate(data.pricing.perMileRate);
      setWeekendMultiplier(data.pricing.weekendMultiplier);
      setNightMultiplier(data.pricing.nightMultiplier);
    } catch (err) {
      console.error('Failed to load superadmin settings', err);
    }
  };

  const fetchAuditLogs = async () => {
    try {
      const res = await axios.get('/api/v1/superadmin/auditlogs');
      setAuditLogs(res.data.data || []);
    } catch (err) {
      console.error('Failed to load audit logs', err);
    }
  };

  useEffect(() => {
    fetchSettings();
    fetchAuditLogs();
  }, []);

  const handleUpdatePricing = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');
    try {
      await axios.put('/api/v1/superadmin/pricing', {
        baseRate: parseFloat(baseRate),
        perMileRate: parseFloat(perMileRate),
        weekendMultiplier: parseFloat(weekendMultiplier),
        nightMultiplier: parseFloat(nightMultiplier)
      });
      setSuccess('Pricing configuration updated successfully.');
      fetchSettings();
    } catch (err) {
      setError('Failed to update pricing configuration.');
    }
  };

  const handleAddCity = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');
    try {
      await axios.post('/api/v1/superadmin/cities', { city: newCity });
      setSuccess(`City "${newCity}" successfully added to operational zones.`);
      setNewCity('');
      fetchSettings();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add city');
    }
  };

  const handleCreateCoupon = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');
    try {
      await axios.post('/api/v1/superadmin/coupons', {
        code: couponCode,
        discountType: couponType,
        value: parseFloat(couponValue),
        expiryDate: couponExpiry
      });
      setSuccess(`Coupon "${couponCode.toUpperCase()}" successfully created.`);
      setCouponCode('');
      setCouponExpiry('');
      fetchSettings();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create coupon');
    }
  };

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black text-secondary-800 tracking-tight flex items-center gap-3">
          <FaLock className="text-orange-500" />
          <span>Super Admin Control Console</span>
        </h1>
        <p className="text-sm font-medium text-secondary-500 mt-1.5">
          Configure active regions, adjust pricing multipliers, distribute coupon codes, configure user permission levels, and verify system audit trails.
        </p>
      </div>

      {success && <div className="text-xs font-bold text-emerald-600 bg-emerald-50 p-3 rounded-xl max-w-md">{success}</div>}
      {error && <div className="text-xs font-bold text-red-600 bg-red-50 p-3 rounded-xl max-w-md">{error}</div>}

      {/* Tabs */}
      <div className="flex border-b border-secondary-200">
        <button onClick={() => setActiveTab('pricing')} className={`py-3 px-6 text-sm font-bold border-b-2 transition-colors cursor-pointer ${activeTab === 'pricing' ? 'border-orange-500 text-orange-500' : 'border-transparent text-secondary-400 hover:text-secondary-600'}`}>
          <FaSlidersH className="inline mr-2" /> Pricing Config
        </button>
        <button onClick={() => setActiveTab('cities')} className={`py-3 px-6 text-sm font-bold border-b-2 transition-colors cursor-pointer ${activeTab === 'cities' ? 'border-orange-500 text-orange-500' : 'border-transparent text-secondary-400 hover:text-secondary-600'}`}>
          <FaGlobe className="inline mr-2" /> Operating Cities
        </button>
        <button onClick={() => setActiveTab('coupons')} className={`py-3 px-6 text-sm font-bold border-b-2 transition-colors cursor-pointer ${activeTab === 'coupons' ? 'border-orange-500 text-orange-500' : 'border-transparent text-secondary-400 hover:text-secondary-600'}`}>
          <FaTag className="inline mr-2" /> Promo Coupons
        </button>
        <button onClick={() => setActiveTab('roles')} className={`py-3 px-6 text-sm font-bold border-b-2 transition-colors cursor-pointer ${activeTab === 'roles' ? 'border-orange-500 text-orange-500' : 'border-transparent text-secondary-400 hover:text-secondary-600'}`}>
          <FaTools className="inline mr-2" /> Permissions Matrix
        </button>
        <button onClick={() => setActiveTab('audit')} className={`py-3 px-6 text-sm font-bold border-b-2 transition-colors cursor-pointer ${activeTab === 'audit' ? 'border-orange-500 text-orange-500' : 'border-transparent text-secondary-400 hover:text-secondary-600'}`}>
          <FaHistory className="inline mr-2" /> Audit Logs
        </button>
      </div>

      {/* Tab Panels */}
      <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs">
        
        {/* Tab 1: Pricing */}
        {activeTab === 'pricing' && (
          <form onSubmit={handleUpdatePricing} className="space-y-6 max-w-xl">
            <h3 className="text-lg font-black text-secondary-800">Dynamic Pricing Config Variables</h3>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider">Base Assistance Fee ($)</label>
                <input type="number" step="0.5" value={baseRate} onChange={e => setBaseRate(e.target.value)} required className="w-full mt-1 px-3 py-2 text-sm bg-secondary-50 border border-secondary-200 rounded-xl focus:border-orange-500 focus:outline-none" />
              </div>
              <div>
                <label className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider">Per-Mile Operational Rate ($)</label>
                <input type="number" step="0.1" value={perMileRate} onChange={e => setPerMileRate(e.target.value)} required className="w-full mt-1 px-3 py-2 text-sm bg-secondary-50 border border-secondary-200 rounded-xl focus:border-orange-500 focus:outline-none" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider">Weekend Multiplier</label>
                <input type="number" step="0.05" value={weekendMultiplier} onChange={e => setWeekendMultiplier(e.target.value)} required className="w-full mt-1 px-3 py-2 text-sm bg-secondary-50 border border-secondary-200 rounded-xl focus:border-orange-500 focus:outline-none" />
              </div>
              <div>
                <label className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider">Night Shift Multiplier</label>
                <input type="number" step="0.05" value={nightMultiplier} onChange={e => setNightMultiplier(e.target.value)} required className="w-full mt-1 px-3 py-2 text-sm bg-secondary-50 border border-secondary-200 rounded-xl focus:border-orange-500 focus:outline-none" />
              </div>
            </div>

            <button type="submit" className="px-6 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold rounded-xl transition-colors cursor-pointer shadow-sm">
              Save Pricing Rules
            </button>
          </form>
        )}

        {/* Tab 2: Cities */}
        {activeTab === 'cities' && (
          <div className="space-y-6 max-w-xl">
            <h3 className="text-lg font-black text-secondary-800">Serviced Operating Cities</h3>
            
            <form onSubmit={handleAddCity} className="flex gap-2">
              <input type="text" value={newCity} onChange={e => setNewCity(e.target.value)} required placeholder="e.g. San Francisco" className="flex-1 px-3 py-2 text-sm bg-secondary-50 border border-secondary-200 rounded-xl focus:border-orange-500 focus:outline-none" />
              <button type="submit" className="px-6 bg-secondary-800 hover:bg-secondary-900 text-white text-sm font-bold rounded-xl transition-colors cursor-pointer">
                Add Serviced City
              </button>
            </form>

            <div className="space-y-2 mt-4">
              <label className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider block">Currently Serviced Operational Cities</label>
              <div className="flex flex-wrap gap-2">
                {(settings?.cities || []).map((city, idx) => (
                  <span key={idx} className="px-3 py-1 bg-secondary-100 text-secondary-700 text-xs font-bold rounded-lg border border-secondary-200/50">
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Coupons */}
        {activeTab === 'coupons' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <form onSubmit={handleCreateCoupon} className="space-y-4 md:col-span-1 border-r border-secondary-100 pr-6">
              <h3 className="text-lg font-black text-secondary-800">Create Promo Discount</h3>
              
              <div>
                <label className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider">Coupon Code</label>
                <input type="text" value={couponCode} onChange={e => setCouponCode(e.target.value)} required placeholder="SUMMER25" className="w-full mt-1 px-3 py-2 text-sm bg-secondary-50 border border-secondary-200 rounded-xl focus:border-orange-500 focus:outline-none" />
              </div>

              <div>
                <label className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider block">Discount Type</label>
                <select value={couponType} onChange={e => setCouponType(e.target.value)} className="w-full mt-1 px-3 py-2 text-sm bg-secondary-50 border border-secondary-200 rounded-xl focus:outline-none">
                  <option value="Percentage">Percentage (%)</option>
                  <option value="Flat">Flat ($)</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider">Value</label>
                <input type="number" value={couponValue} onChange={e => setCouponValue(e.target.value)} required className="w-full mt-1 px-3 py-2 text-sm bg-secondary-50 border border-secondary-200 rounded-xl focus:border-orange-500 focus:outline-none" />
              </div>

              <div>
                <label className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider">Expiry Date</label>
                <input type="date" value={couponExpiry} onChange={e => setCouponExpiry(e.target.value)} required className="w-full mt-1 px-3 py-2 text-sm bg-secondary-50 border border-secondary-200 rounded-xl focus:border-orange-500 focus:outline-none" />
              </div>

              <button type="submit" className="w-full py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold rounded-xl transition-colors cursor-pointer">
                Create Promo Coupon
              </button>
            </form>

            <div className="md:col-span-2 space-y-4">
              <h3 className="text-lg font-black text-secondary-800">Active Coupons</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(settings?.coupons || []).map((coupon, idx) => (
                  <div key={idx} className="border border-dashed border-secondary-200 p-4 rounded-xl flex items-center justify-between">
                    <div>
                      <span className="font-bold text-orange-600 bg-orange-50 px-2.5 py-0.5 rounded text-xs">{coupon.code}</span>
                      <h4 className="text-sm font-bold text-secondary-800 mt-2">
                        {coupon.discountType === 'Percentage' ? `${coupon.value}% off` : `$${coupon.value} off`}
                      </h4>
                      <p className="text-[10px] text-secondary-400 mt-0.5">Expires: {new Date(coupon.expiryDate).toLocaleDateString()}</p>
                    </div>
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Active</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Roles */}
        {activeTab === 'roles' && (
          <div className="space-y-6">
            <h3 className="text-lg font-black text-secondary-800">Operational Roles & Permissions Matrix</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-secondary-100 text-secondary-400 font-bold uppercase tracking-wider">
                    <th className="pb-3 pl-2">System User Role</th>
                    <th className="pb-3">Permissions Capabilities Whitelist</th>
                    <th className="pb-3 text-right pr-2">Access Status</th>
                  </tr>
                </thead>
                <tbody>
                  {(settings?.roles || []).map((role, idx) => (
                    <tr key={idx} className="border-b border-secondary-50 hover:bg-secondary-50/50 transition-colors">
                      <td className="py-4 pl-2 font-bold text-secondary-800">{role.roleName}</td>
                      <td className="py-4">
                        <div className="flex flex-wrap gap-1.5">
                          {(role?.permissions || []).map((perm, pidx) => (
                            <span key={pidx} className="px-2 py-0.5 bg-orange-50 text-orange-600 text-[10px] font-bold rounded">
                              {perm}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-4 text-right pr-2">
                        <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-600 rounded font-bold">Configured</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 5: Audit Logs */}
        {activeTab === 'audit' && (
          <div className="space-y-6">
            <h3 className="text-lg font-black text-secondary-800">Operator Audit Logs (Security Events Trail)</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-secondary-100 text-secondary-400 font-bold uppercase tracking-wider">
                    <th className="pb-3 pl-2">Event</th>
                    <th className="pb-3">Operator User</th>
                    <th className="pb-3">Event Details</th>
                    <th className="pb-3">IP Address</th>
                    <th className="pb-3 text-right pr-2">Timestamp</th>
                  </tr>
                </thead>
                <tbody>
                  {(!auditLogs || auditLogs.length === 0) ? (
                    <tr>
                      <td colSpan="5" className="text-center py-8 text-secondary-400 font-semibold">
                        No audit logs recorded.
                      </td>
                    </tr>
                  ) : (
                    (auditLogs || []).map((log, idx) => (
                      <tr key={idx} className="border-b border-secondary-50 hover:bg-secondary-50/50 transition-colors">
                        <td className="py-4 pl-2">
                          <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${log.action.includes('ESCALATION') ? 'bg-red-50 text-red-600' : 'bg-secondary-100 text-secondary-700'}`}>
                            {log.action}
                          </span>
                        </td>
                        <td className="py-4 font-bold text-secondary-800">
                          {log.actor ? `${log.actor.name} (${log.actor.role})` : 'System'}
                        </td>
                        <td className="py-4 text-secondary-500 font-medium max-w-sm truncate">{log.details}</td>
                        <td className="py-4 text-secondary-400 font-semibold">{log.ipAddress}</td>
                        <td className="py-4 text-right pr-2 text-secondary-400 font-semibold">
                          {new Date(log.createdAt).toLocaleString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SuperAdminPortal;
