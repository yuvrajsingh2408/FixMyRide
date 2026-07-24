import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCustomer } from '../../context/CustomerContext';
import Card from '../../components/Card';
import Button from '../../components/Button';
import ConfirmationModal from '../../components/ConfirmationModal';
import {
  ThemeSettings,
  LanguageSettings,
  PrivacySettings,
  NotificationPreferences,
  SecuritySettings
} from '../../components/shared/SettingsModules';
import { FaTrashAlt } from 'react-icons/fa';

const Settings = () => {
  const { settings, setSettings } = useCustomer();
  const navigate = useNavigate();

  // Delete modal triggers
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleToggleTheme = () => {
    setSettings((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light'
    }));
  };

  const handleLanguageChange = (lang) => {
    setSettings((prev) => ({ ...prev, language: lang }));
  };

  const handleNotifChange = (notifs) => {
    setSettings((prev) => ({ ...prev, notifications: notifs }));
  };

  const handlePrivacyChange = (privs) => {
    setSettings((prev) => ({ ...prev, privacy: privs }));
  };

  const handlePasswordSubmit = (passwords) => {
    // Mock change handler
    console.log('Mock password update triggers success.', passwords);
  };

  // Delete Account
  const handleDeleteAccount = () => {
    setIsDeleting(true);
    setTimeout(() => {
      setIsDeleting(false);
      setIsDeleteOpen(false);
      localStorage.clear();
      navigate('/login');
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col gap-1.5">
        <h1 className="font-display font-black text-secondary-800 text-3xl">Portal Settings</h1>
        <p className="text-secondary-500 text-sm">Manage configuration preference, account security, and credentials.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="md:col-span-2 space-y-6">
          {/* Preferences */}
          <Card title="Preferences & Localization">
            <div className="space-y-2">
              <ThemeSettings theme={settings.theme} onToggle={handleToggleTheme} />
              <LanguageSettings language={settings.language} onChange={handleLanguageChange} />
            </div>
          </Card>

          {/* Privacy */}
          <Card title="Privacy Settings" subtitle="Live tracking data policies">
            <PrivacySettings
              privacy={settings.privacy || { locationSharing: true, profileVisible: true }}
              onChange={handlePrivacyChange}
            />
          </Card>

          {/* Password Settings */}
          <Card title="Security & Authentication" subtitle="Change Account Password">
            <SecuritySettings onSubmitPassword={handlePasswordSubmit} />
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Notifications config */}
          <Card title="Notifications">
            <NotificationPreferences
              preferences={settings.notifications}
              onChange={handleNotifChange}
            />
          </Card>

          {/* Danger zone */}
          <Card title="Danger Zone" className="border-red-200/50">
            <div className="space-y-4">
              <p className="text-xs text-secondary-400">Permanent actions that cannot be recovered.</p>
              <Button
                variant="danger"
                className="w-full text-xs flex justify-center gap-2 py-2"
                onClick={() => setIsDeleteOpen(true)}
                icon={FaTrashAlt}
              >
                Delete Account
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* Delete account confirmation modal */}
      <ConfirmationModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDeleteAccount}
        title="Delete Your Account Permanently?"
        message="This action is absolute. You will lose access to all your registered vehicles, rescue history logs, and billing history. FixMyRide cannot restore deleted profiles."
        confirmText="Yes, Delete My Account"
        cancelText="Cancel"
        variant="danger"
        isLoading={isDeleting}
      />
    </div>
  );
};

export default Settings;
