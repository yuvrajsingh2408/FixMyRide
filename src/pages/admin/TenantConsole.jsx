import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaBuilding, FaPlus, FaKey, FaGlobe, FaSlidersH, FaTrash, FaCheckCircle, FaBan } from 'react-icons/fa';

const TenantConsole = () => {
  const [tenants, setTenants] = useState([]);
  
  // Form states
  const [name, setName] = useState('');
  const [subdomain, setSubdomain] = useState('');
  const [primaryColor, setPrimaryColor] = useState('#f97316');
  const [secondaryColor, setSecondaryColor] = useState('#1e293b');
  const [theme, setTheme] = useState('light');
  const [subscriptionTier, setSubscriptionTier] = useState('Free');

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchTenants = async () => {
    try {
      const res = await axios.get('/api/v2/tenants');
      setTenants(res.data.data || []);
    } catch (err) {
      console.error('Failed to load tenants list', err);
    }
  };

  useEffect(() => {
    fetchTenants();
  }, []);

  const handleRegisterTenant = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await axios.post('/api/v2/tenants', {
        name,
        subdomain,
        branding: {
          primaryColor,
          secondaryColor,
          theme
        },
        subscriptionTier
      });
      setSuccess(`Tenant company "${name}" registered successfully.`);
      fetchTenants();

      // Clear form
      setName('');
      setSubdomain('');
      setPrimaryColor('#f97316');
      setSecondaryColor('#1e293b');
      setTheme('light');
      setSubscriptionTier('Free');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register SaaS company');
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      await axios.put(`/api/v2/tenants/${id}`, { status });
      fetchTenants();
    } catch (err) {
      console.error('Failed to update tenant status', err);
    }
  };

  const handleDeleteTenant = async (id) => {
    if (!window.confirm('Are you sure you want to delete this tenant company?')) return;
    try {
      await axios.delete(`/api/v2/tenants/${id}`);
      fetchTenants();
    } catch (err) {
      console.error('Failed to delete tenant', err);
    }
  };

  const freeCount = tenants.filter(t => t.subscriptionTier === 'Free').length;
  const growthCount = tenants.filter(t => t.subscriptionTier === 'Growth').length;
  const enterpriseCount = tenants.filter(t => t.subscriptionTier === 'Enterprise').length;

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black text-secondary-800 tracking-tight flex items-center gap-3">
          <FaBuilding className="text-orange-500" />
          <span>SaaS Multi-Tenant Console</span>
        </h1>
        <p className="text-sm font-medium text-secondary-500 mt-1.5">
          Register client companies, manage dedicated subdomains, custom white-label branding, subscription plans, and secure API keys.
        </p>
      </div>

      {/* Analytics Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs">
          <p className="text-xs font-bold text-secondary-400 uppercase tracking-wider">Total Companies</p>
          <h3 className="text-3xl font-black text-secondary-800 mt-1">{tenants.length}</h3>
        </div>
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs">
          <p className="text-xs font-bold text-secondary-400 uppercase tracking-wider">Free Tier</p>
          <h3 className="text-3xl font-black text-secondary-800 mt-1">{freeCount}</h3>
        </div>
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs">
          <p className="text-xs font-bold text-secondary-400 uppercase tracking-wider">Growth Tier</p>
          <h3 className="text-3xl font-black text-secondary-800 mt-1">{growthCount}</h3>
        </div>
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs">
          <p className="text-xs font-bold text-secondary-400 uppercase tracking-wider">Enterprise Tier</p>
          <h3 className="text-3xl font-black text-secondary-800 mt-1">{enterpriseCount}</h3>
        </div>
      </div>

      {error && <div className="text-xs font-bold text-red-600 bg-red-50 p-3 rounded-xl max-w-md">{error}</div>}
      {success && <div className="text-xs font-bold text-emerald-600 bg-emerald-50 p-3 rounded-xl max-w-md">{success}</div>}

      {/* Form and List Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Register Company Form */}
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs lg:col-span-1 space-y-6">
          <div>
            <h3 className="text-lg font-black text-secondary-800 flex items-center gap-2">
              <FaPlus className="text-orange-500" />
              <span>Register SaaS Company</span>
            </h3>
            <p className="text-xs text-secondary-400 mt-1">Spin up a new dedicated workspace instance</p>
          </div>

          <form onSubmit={handleRegisterTenant} className="space-y-4">
            <div>
              <label className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider">Company Name</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)} required placeholder="e.g. Apex Towing" className="w-full mt-1 px-3 py-2 text-sm bg-secondary-50 border border-secondary-200 rounded-xl focus:border-orange-500 focus:outline-none" />
            </div>

            <div>
              <label className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider">Dedicated Subdomain</label>
              <div className="flex items-center bg-secondary-50 border border-secondary-200 rounded-xl overflow-hidden mt-1">
                <input type="text" value={subdomain} onChange={e => setSubdomain(e.target.value)} required placeholder="apex" className="flex-1 px-3 py-2 text-sm bg-transparent border-none focus:outline-none" />
                <span className="bg-secondary-200 px-3 py-2 text-xs font-bold text-secondary-500 border-l border-secondary-200">.fixmyride.com</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider block">Primary Color</label>
                <div className="flex gap-2 items-center mt-1">
                  <input type="color" value={primaryColor} onChange={e => setPrimaryColor(e.target.value)} className="w-8 h-8 rounded border border-secondary-200 cursor-pointer" />
                  <span className="text-xs font-mono font-bold uppercase text-secondary-500">{primaryColor}</span>
                </div>
              </div>
              <div>
                <label className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider block">Secondary Color</label>
                <div className="flex gap-2 items-center mt-1">
                  <input type="color" value={secondaryColor} onChange={e => setSecondaryColor(e.target.value)} className="w-8 h-8 rounded border border-secondary-200 cursor-pointer" />
                  <span className="text-xs font-mono font-bold uppercase text-secondary-500">{secondaryColor}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider block">Theme Mode</label>
                <select value={theme} onChange={e => setTheme(e.target.value)} className="w-full mt-1 px-3 py-2 text-sm bg-secondary-50 border border-secondary-200 rounded-xl focus:outline-none">
                  <option value="light">Light Theme</option>
                  <option value="dark">Dark Theme</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider block">SaaS Tier</label>
                <select value={subscriptionTier} onChange={e => setSubscriptionTier(e.target.value)} className="w-full mt-1 px-3 py-2 text-sm bg-secondary-50 border border-secondary-200 rounded-xl focus:outline-none">
                  <option value="Free">Free Plan</option>
                  <option value="Growth">Growth Plan</option>
                  <option value="Enterprise">Enterprise Plan</option>
                </select>
              </div>
            </div>

            <button type="submit" className="w-full py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold rounded-xl transition-colors cursor-pointer shadow-sm">
              Register Tenant Company
            </button>
          </form>
        </div>

        {/* Active Companies List Table */}
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs lg:col-span-2 space-y-6">
          <div>
            <h3 className="text-lg font-black text-secondary-800">Active Tenant Workspaces</h3>
            <p className="text-xs text-secondary-400 mt-1">White-labeled business workspaces configurations</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-secondary-100 text-secondary-400 font-bold uppercase tracking-wider">
                  <th className="pb-3 pl-2">Company</th>
                  <th className="pb-3">Subdomain</th>
                  <th className="pb-3">SaaS Tier</th>
                  <th className="pb-3">Theme/Branding</th>
                  <th className="pb-3">API Token Key</th>
                  <th className="pb-3 text-right pr-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {(!tenants || tenants.length === 0) ? (
                  <tr>
                    <td colSpan="6" className="text-center py-8 text-secondary-400 font-semibold">
                      No SaaS client companies registered yet.
                    </td>
                  </tr>
                ) : (
                  (tenants || []).map(t => (
                    <tr key={t._id} className="border-b border-secondary-50 hover:bg-secondary-50/50 transition-colors">
                      <td className="py-4 pl-2 font-bold text-secondary-800">
                        {t.name}
                      </td>
                      <td className="py-4 font-semibold text-orange-600">
                        <span className="flex items-center gap-1">
                          <FaGlobe size={10} />
                          <span>{t.subdomain}.fixmyride.com</span>
                        </span>
                      </td>
                      <td className="py-4 font-bold text-secondary-600">
                        {t.subscriptionTier}
                      </td>
                      <td className="py-4">
                        <div className="flex gap-1 items-center">
                          <span className="w-4 h-4 rounded-full border border-secondary-200 block" style={{ backgroundColor: t.branding.primaryColor }}></span>
                          <span className="w-4 h-4 rounded-full border border-secondary-200 block" style={{ backgroundColor: t.branding.secondaryColor }}></span>
                          <span className="text-[10px] text-secondary-400 font-bold uppercase ml-1">{t.branding.theme}</span>
                        </div>
                      </td>
                      <td className="py-4 text-secondary-400 font-mono truncate max-w-[80px]" title={t.apiKey}>
                        {t.apiKey}
                      </td>
                      <td className="py-4 text-right pr-2 space-x-2">
                        {t.status === 'Active' ? (
                          <button onClick={() => handleUpdateStatus(t._id, 'Suspended')} className="p-1.5 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors cursor-pointer" title="Suspend Tenant">
                            <FaBan size={12} />
                          </button>
                        ) : (
                          <button onClick={() => handleUpdateStatus(t._id, 'Active')} className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer" title="Activate Tenant">
                            <FaCheckCircle size={12} />
                          </button>
                        )}
                        <button onClick={() => handleDeleteTenant(t._id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer" title="Delete Tenant">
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
    </div>
  );
};

export default TenantConsole;
