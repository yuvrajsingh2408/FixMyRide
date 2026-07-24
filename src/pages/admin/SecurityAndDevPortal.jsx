import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  FaCode, FaKey, FaShieldAlt, FaDatabase, 
  FaUndo, FaPlus, FaCheckCircle, FaTrash, FaSyncAlt, FaDownload 
} from 'react-icons/fa';

const SecurityAndDevPortal = () => {
  const [apiKeyLabel, setApiKeyLabel] = useState('');
  const [apiKeys, setApiKeys] = useState([]);
  const [backups, setBackups] = useState([]);
  const [securityLogs, setSecurityLogs] = useState(null);
  const [openApiSpec, setOpenApiSpec] = useState(null);

  const [loadingKeys, setLoadingKeys] = useState(false);
  const [loadingBackups, setLoadingBackups] = useState(false);
  const [loadingSecurity, setLoadingSecurity] = useState(false);

  useEffect(() => {
    fetchApiKeys();
    fetchBackupHistory();
    fetchSecurityLogs();
    fetchOpenApiSpecs();
  }, []);

  const fetchApiKeys = () => {
    // Return sample developer keys in portal
    setApiKeys([
      { label: 'Platform Website Client', apiKey: 'fmr_pub_8h3d7d8e2s1s9dkf', rateLimit: '100 requests / minute', status: 'Active', createdAt: new Date(Date.now() - 86400000).toLocaleDateString() },
      { label: 'Mobile Dispatch iOS App', apiKey: 'fmr_pub_1s2d8f9g0h8j8k9l', rateLimit: '500 requests / minute', status: 'Active', createdAt: new Date(Date.now() - 172800000).toLocaleDateString() }
    ]);
  };

  const handleCreateApiKey = async (e) => {
    e.preventDefault();
    setLoadingKeys(true);
    try {
      const res = await axios.post('/api/v3/developer/api-keys', { label: apiKeyLabel });
      const newKey = {
        label: res.data.data.label,
        apiKey: res.data.data.apiKey,
        rateLimit: res.data.data.rateLimit,
        status: res.data.data.status,
        createdAt: new Date().toLocaleDateString()
      };
      setApiKeys([newKey, ...apiKeys]);
      setApiKeyLabel('');
    } catch (err) {
      console.error(err);
    }
    setLoadingKeys(false);
  };

  const fetchBackupHistory = () => {
    setBackups([
      { backupId: 'bak_1721382400', collections: ['users', 'bookings', 'mechanics'], fileSize: '42.1 MB', status: 'Completed', createdAt: new Date(Date.now() - 3600000 * 24).toLocaleString() },
      { backupId: 'bak_1721296000', collections: ['users', 'bookings', 'mechanics', 'invoices'], fileSize: '41.8 MB', status: 'Completed', createdAt: new Date(Date.now() - 3600000 * 48).toLocaleString() }
    ]);
  };

  const triggerBackupSnapshot = async () => {
    setLoadingBackups(true);
    try {
      const res = await axios.post('/api/v3/backup/restore');
      const data = res.data.data;
      const newBackup = {
        backupId: data.backupId,
        collections: data.collections,
        fileSize: data.fileSize,
        status: data.status,
        createdAt: new Date().toLocaleString()
      };
      setBackups([newBackup, ...backups]);
    } catch (err) {
      console.error(err);
    }
    setLoadingBackups(false);
  };

  const fetchSecurityLogs = async () => {
    setLoadingSecurity(true);
    try {
      const res = await axios.get('/api/v3/security/center');
      setSecurityLogs(res.data.data);
    } catch (err) {
      console.error(err);
    }
    setLoadingSecurity(false);
  };

  const fetchOpenApiSpecs = async () => {
    try {
      const res = await axios.get('/api/v3/developer/specs');
      setOpenApiSpec(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-12">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black text-secondary-800 tracking-tight flex items-center gap-3">
          <FaShieldAlt className="text-orange-500" />
          <span>Security & Developer Portal</span>
        </h1>
        <p className="text-sm font-medium text-secondary-500 mt-1.5">
          Generate API keys, download OpenAPI schemas, configure rate-limiters, trigger database restore points, and inspect intrusion log trails.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* API Key management */}
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs lg:col-span-1 space-y-6">
          <div>
            <h3 className="text-lg font-black text-secondary-800 flex items-center gap-2">
              <FaKey className="text-orange-500" />
              <span>Public API Token Keys</span>
            </h3>
            <p className="text-xs text-secondary-400 mt-1">Authorized client keys for public routing integrations</p>
          </div>

          <form onSubmit={handleCreateApiKey} className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-secondary-400 block mb-1">Key Label</label>
              <input type="text" value={apiKeyLabel} onChange={e => setApiKeyLabel(e.target.value)} required placeholder="e.g. Android Dispatch App" className="w-full px-3 py-2 bg-secondary-50 border border-secondary-200 rounded-xl" />
            </div>

            <button type="submit" disabled={loadingKeys} className="w-full py-2 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl disabled:opacity-50">
              {loadingKeys ? 'Generating...' : 'Generate New API Key'}
            </button>
          </form>

          <div className="space-y-3 pt-2">
            {(apiKeys || []).map((k, i) => (
              <div key={i} className="border border-secondary-100 p-3 rounded-xl space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-secondary-800">{k.label}</span>
                  <span className="bg-emerald-50 text-emerald-600 text-[9px] font-black px-2 py-0.5 rounded uppercase">{k.status}</span>
                </div>
                <p className="font-mono text-[10px] text-secondary-400 select-all truncate">{k.apiKey}</p>
                <div className="flex justify-between text-[10px] text-secondary-400 font-semibold">
                  <span>Limit: {k.rateLimit}</span>
                  <span>Created: {k.createdAt}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Backups & disaster recovery Console */}
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs lg:col-span-1 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-black text-secondary-800 flex items-center gap-2">
                <FaDatabase className="text-orange-500" />
                <span>Disaster Recovery</span>
              </h3>
              <p className="text-xs text-secondary-400 mt-1">Configure daily database restore points</p>
            </div>
            <button onClick={triggerBackupSnapshot} disabled={loadingBackups} className="p-2 bg-orange-50 text-orange-600 rounded-lg hover:bg-orange-100 transition-colors disabled:opacity-50">
              <FaPlus size={12} />
            </button>
          </div>

          <div className="space-y-3">
            {(backups || []).map((b, i) => (
              <div key={i} className="border border-secondary-100 p-3 rounded-xl space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <span className="font-mono font-bold text-secondary-700">{b.backupId}</span>
                  <span className="bg-emerald-50 text-emerald-600 text-[9px] font-black px-2 py-0.5 rounded uppercase">{b.status}</span>
                </div>
                <div className="text-[10px] text-secondary-400 space-y-1">
                  <p>Collections: {b.collections.join(', ')}</p>
                  <p>File Size: {b.fileSize}</p>
                  <p>Created: {b.createdAt}</p>
                </div>
                <button className="w-full py-1 border border-orange-200 text-orange-600 rounded-lg hover:bg-orange-50 transition-colors font-bold text-[10px] flex items-center justify-center gap-1.5 cursor-pointer">
                  <FaUndo size={9} />
                  <span>Restore Snapshot</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Security Logs */}
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs lg:col-span-1 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-black text-secondary-800 flex items-center gap-2">
                <FaShieldAlt className="text-orange-500" />
                <span>Security Threat Audit</span>
              </h3>
              <p className="text-xs text-secondary-400 mt-1">Inspect device locations and blocked threat logs</p>
            </div>
            <button onClick={fetchSecurityLogs} className="text-secondary-400 hover:text-orange-500 transition-colors">
              <FaSyncAlt size={12} />
            </button>
          </div>

          {securityLogs ? (
            <div className="space-y-4 text-xs">
              <div className="space-y-2">
                <p className="font-bold text-secondary-400 uppercase tracking-wider text-[9px]">Active Session Devices</p>
                {(securityLogs?.activeSessions || []).map((s, idx) => (
                  <div key={idx} className="bg-secondary-50 p-2.5 rounded-lg flex justify-between">
                    <div>
                      <p className="font-bold text-secondary-800">{s.device}</p>
                      <p className="text-[10px] text-secondary-400">{s.location} • {s.ip}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2 border-t border-secondary-50 pt-3">
                <p className="font-bold text-red-500 uppercase tracking-wider text-[9px]">Blocked Intrusion Attempts</p>
                {(securityLogs?.blockedThreats || []).map((t, idx) => (
                  <div key={idx} className="bg-red-50/50 p-2.5 rounded-lg border border-red-100 flex justify-between text-red-800">
                    <div>
                      <p className="font-bold">{t.reason}</p>
                      <p className="text-[10px] text-red-600">{t.country} • IP: {t.ip}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-xs text-secondary-400">Loading intrusion registers logs details...</p>
          )}
        </div>
      </div>

      {/* OpenAPI Swagger specification viewer */}
      {openApiSpec && (
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-black text-secondary-800 flex items-center gap-2">
              <FaCode className="text-orange-500" />
              <span>Swagger OpenAPI Specs Console</span>
            </h3>
            <button className="px-3 py-1.5 bg-orange-50 text-orange-600 font-bold rounded-xl text-xs flex items-center gap-1 hover:bg-orange-100 transition-colors">
              <FaDownload size={11} />
              <span>Download Schema</span>
            </button>
          </div>
          <div className="bg-secondary-900 text-secondary-100 p-4 rounded-xl font-mono text-[10px] overflow-x-auto max-h-[300px]">
            <pre>{JSON.stringify(openApiSpec, null, 2)}</pre>
          </div>
        </div>
      )}
    </div>
  );
};

export default SecurityAndDevPortal;
