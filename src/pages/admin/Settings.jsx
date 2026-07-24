import React, { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import Card from '../../components/Card';
import InputField from '../../components/InputField';
import Button from '../../components/Button';
import { FaCheckCircle, FaTrashAlt, FaKey, FaShieldAlt } from 'react-icons/fa';

const Settings = () => {
  const { platformSettings, setPlatformSettings } = useAdmin();

  const [formData, setFormData] = useState({
    siteName: platformSettings.general.siteName,
    supportEmail: platformSettings.general.supportEmail,
    maintenanceMode: platformSettings.general.maintenanceMode,
    primaryColor: platformSettings.branding.primaryColor,
    smtpHost: platformSettings.email.host,
    smtpPort: platformSettings.email.port,
    twilioSid: platformSettings.sms.twilioSid,
    backupFreq: platformSettings.backups.frequency
  });

  const [success, setSuccess] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setPlatformSettings({
      ...platformSettings,
      general: {
        siteName: formData.siteName,
        supportEmail: formData.supportEmail,
        maintenanceMode: formData.maintenanceMode
      },
      branding: {
        ...platformSettings.branding,
        primaryColor: formData.primaryColor
      },
      email: {
        ...platformSettings.email,
        host: formData.smtpHost,
        port: formData.smtpPort
      },
      sms: {
        ...platformSettings.sms,
        twilioSid: formData.twilioSid
      },
      backups: {
        ...platformSettings.backups,
        frequency: formData.backupFreq
      }
    });

    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col gap-1.5 text-left">
        <h1 className="font-display font-black text-secondary-800 text-3xl">Platform Settings</h1>
        <p className="text-secondary-500 text-sm">Configure system branding, email/SMS gateways, backups frequencies, and maintenance parameters.</p>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left">
        
        {/* Core fields (2/3 col) */}
        <div className="lg:col-span-2 space-y-6">
          {/* General and branding */}
          <Card title="General & Branding configurations">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <InputField
                  label="Platform Site Name"
                  id="set-site-name"
                  value={formData.siteName}
                  onChange={(e) => setFormData({ ...formData, siteName: e.target.value })}
                  required
                />
              </div>
              <InputField
                label="Primary Brand Color"
                id="set-color"
                value={formData.primaryColor}
                onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                required
              />
              <div className="sm:col-span-3">
                <InputField
                  label="Support Operations Email"
                  id="set-email"
                  type="email"
                  value={formData.supportEmail}
                  onChange={(e) => setFormData({ ...formData, supportEmail: e.target.value })}
                  required
                />
              </div>
            </div>
          </Card>

          {/* Gateways email / sms */}
          <Card title="Gateways & Messaging credentials">
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField
                  label="SMTP Server Hostname"
                  id="set-smtp-host"
                  value={formData.smtpHost}
                  onChange={(e) => setFormData({ ...formData, smtpHost: e.target.value })}
                  required
                />
                <InputField
                  label="SMTP Server Port"
                  id="set-smtp-port"
                  value={formData.smtpPort}
                  onChange={(e) => setFormData({ ...formData, smtpPort: e.target.value })}
                  required
                />
              </div>

              <InputField
                label="Twilio SMS API SID"
                id="set-twilio-sid"
                value={formData.twilioSid}
                onChange={(e) => setFormData({ ...formData, twilioSid: e.target.value })}
                required
              />
            </div>
          </Card>

          {/* API keys lists UI */}
          <Card title="API Access Tokens" subtitle="Platform integrated developer keys">
            <div className="space-y-3">
              {(platformSettings?.apiKeys || []).map((key) => (
                <div
                  key={key.name}
                  className="p-4 bg-secondary-50 border border-secondary-200 rounded-2xl flex items-center justify-between gap-4 font-semibold text-xs text-secondary-500"
                >
                  <div className="space-y-0.5">
                    <p className="font-extrabold text-secondary-800 flex items-center gap-1.5">
                      <FaKey className="text-secondary-400 shrink-0" size={12} />
                      <span>{key.name}</span>
                    </p>
                    <p className="text-[10px] text-secondary-400 font-mono font-bold">{key.key}</p>
                  </div>
                  <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${
                    key.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border border-emerald-250' : 'bg-red-50 text-red-700 border border-red-250'
                  }`}>
                    {key.status}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right side panels backups / maintenance (1/3 col) */}
        <div className="space-y-6">
          {/* Operations settings */}
          <Card title="Operations Center">
            <div className="space-y-4">
              
              {/* Maintenance Toggle */}
              <div className="flex justify-between items-center pb-3.5 border-b border-secondary-100">
                <div>
                  <h4 className="font-bold text-secondary-800 text-xs flex items-center gap-1.5">
                    <FaShieldAlt className="text-red-500 shrink-0 animate-pulse" size={13} />
                    <span>Maintenance Mode</span>
                  </h4>
                  <p className="text-[10px] text-secondary-400 mt-0.5">Offline mode for customers</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.maintenanceMode}
                    onChange={(e) => setFormData({ ...formData, maintenanceMode: e.target.checked })}
                    className="sr-only peer cursor-pointer"
                  />
                  <div className="w-9 h-5 bg-secondary-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-secondary-300 after:border after:rounded-full after:height-4 after:h-4 after:w-4 after:transition-all peer-checked:bg-orange-500" />
                </label>
              </div>

              {/* Backup details */}
              <div className="flex flex-col gap-1.5 text-xs">
                <label className="text-xs font-semibold text-secondary-700 tracking-wide font-display">Backups Frequency</label>
                <select
                  value={formData.backupFreq}
                  onChange={(e) => setFormData({ ...formData, backupFreq: e.target.value })}
                  className="w-full rounded-xl py-2.5 px-4 bg-white border border-secondary-200 text-xs font-bold text-secondary-800 focus:outline-none focus-ring"
                >
                  <option value="Hourly">Hourly Incremental</option>
                  <option value="Daily">Daily Snapshot</option>
                  <option value="Weekly">Weekly Complete</option>
                </select>
              </div>

              {success && (
                <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold justify-center pt-1 animate-pulse">
                  <FaCheckCircle /> Configuration parameters saved!
                </div>
              )}

              <div className="pt-2">
                <Button type="submit" variant="primary" className="w-full text-xs py-2.5">
                  Save All Configurations
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </form>
    </div>
  );
};

export default Settings;
