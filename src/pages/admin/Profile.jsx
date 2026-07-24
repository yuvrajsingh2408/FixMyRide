import React, { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import Card from '../../components/Card';
import InputField from '../../components/InputField';
import Button from '../../components/Button';
import { SecuritySettings } from '../../components/shared/SettingsModules';
import { FaUserCircle, FaShieldAlt, FaUpload, FaCheckCircle } from 'react-icons/fa';

const Profile = () => {
  const { profile, setProfile } = useAdmin();

  const [formData, setFormData] = useState({
    name: profile.name,
    email: profile.email
  });

  const [success, setSuccess] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [avatar, setAvatar] = useState(profile.avatar);

  const handleSave = (e) => {
    e.preventDefault();
    setProfile({
      ...profile,
      name: formData.name,
      email: formData.email
    });
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const handlePasswordSubmit = (passwords) => {
    console.log('Mock admin password updated successfully.', passwords);
  };

  const handleMockUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    setTimeout(() => {
      setUploading(false);
      setAvatar(file.name.slice(0, 2).toUpperCase());
      alert('Mock profile photo uploaded and mapped successfully!');
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col gap-1.5 text-left">
        <h1 className="font-display font-black text-secondary-800 text-3xl">Admin Profile</h1>
        <p className="text-secondary-500 text-sm">Configure console credentials, edit admin details, and examine console audit logs.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left">
        
        {/* Profile configurations fields (2/3 col) */}
        <div className="lg:col-span-2 space-y-6">
          {/* General info */}
          <Card title="Account Credentials">
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField
                  label="Administrator Name"
                  id="adm-name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
                <InputField
                  label="Security Email Address"
                  id="adm-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              {success && (
                <p className="text-xs text-emerald-600 font-bold">Admin credentials updated successfully!</p>
              )}

              <div className="flex justify-end pt-1">
                <Button type="submit" variant="primary">
                  Save Credentials
                </Button>
              </div>
            </form>
          </Card>

          {/* Change password security */}
          <Card title="Authentication Password" subtitle="Change console passwords">
            <SecuritySettings onSubmitPassword={handlePasswordSubmit} />
          </Card>
        </div>

        {/* Audit trail and photo (1/3 col) */}
        <div className="space-y-6">
          {/* Profile photo upload */}
          <Card title="Security Photo Profile">
            <div className="flex flex-col items-center justify-center text-center p-4 space-y-4">
              <div className="h-20 w-20 rounded-full bg-slate-900 border-2 border-slate-750 text-orange-500 font-display font-black text-2xl flex items-center justify-center shadow-lg relative">
                {avatar}
                <label className="absolute bottom-0 right-0 h-6 w-6 rounded-full bg-white border border-secondary-200 shadow flex items-center justify-center text-[10px] text-secondary-500 hover:text-secondary-800 cursor-pointer">
                  <input
                    type="file"
                    accept=".jpg,.png"
                    onChange={handleMockUpload}
                    className="sr-only"
                  />
                  <span>+</span>
                </label>
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-black text-secondary-800">{profile.name}</h4>
                <p className="text-[10px] text-red-500 font-bold uppercase tracking-wider">{profile.role}</p>
              </div>
              {uploading && (
                <p className="text-[9px] text-orange-500 animate-pulse font-bold">Uploading profile photo...</p>
              )}
            </div>
          </Card>

          {/* Audit trail details logs */}
          <Card title="My Console Action logs" subtitle="Administrator actions audit trail">
            <div className="space-y-4 relative pl-3 border-l-2 border-secondary-100 font-semibold text-xs text-secondary-500">
              {(profile?.logs || []).map((log, idx) => (
                <div key={idx} className="relative space-y-0.5 pb-2">
                  <div className="absolute -left-[17px] top-1.5 h-2 w-2 rounded-full bg-slate-950 ring-4 ring-white" />
                  <p className="text-secondary-750 font-bold leading-snug">{log.action}</p>
                  <p className="text-[9px] text-secondary-400 font-bold mt-0.5">{log.time}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;
