import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMechanic } from '../../context/MechanicContext';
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
  const { isOnline, setIsOnline } = useMechanic();
  const navigate = useNavigate();

  // Local settings mocks since they aren't globally saved for mechanic context
  const [localSettings, setLocalSettings] = useState({
    theme: 'light',
    language: 'English',
    notifications: { email: true, push: true, sms: false },
    privacy: { locationSharing: true, profileVisible: true }
  });

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleToggleTheme = () => {
    setLocalSettings((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light'
    }));
  };

  const handleLanguageChange = (lang) => {
    setLocalSettings((prev) => ({ ...prev, language: lang }));
  };

  const handleNotifChange = (notifs) => {
    setLocalSettings((prev) => ({ ...prev, notifications: notifs }));
  };

  const handlePrivacyChange = (privs) => {
    setLocalSettings((prev) => ({ ...prev, privacy: privs }));
  };

  const handlePasswordSubmit = (passwords) => {
    console.log('Mock password update success for mechanic.', passwords);
  };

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
      <div className="flex flex-col gap-1.5 text-left">
        <h1 className="font-display font-black text-secondary-800 text-3xl">Portal Settings</h1>
        <p className="text-secondary-500 text-sm">Configure working options, notification channels, and change system credentials.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left columns */}
        <div className="md:col-span-2 space-y-6">
          {/* Preferences */}
          <Card title="Preferences & Localization">
            <div className="space-y-2">
              <ThemeSettings theme={localSettings.theme} onToggle={handleToggleTheme} />
              <LanguageSettings language={localSettings.language} onChange={handleLanguageChange} />
            </div>
          </Card>

          {/* Privacy */}
          <Card title="Privacy Settings" subtitle="Customer tracking sharing options">
            <PrivacySettings
              privacy={localSettings.privacy}
              onChange={handlePrivacyChange}
            />
          </Card>

          {/* Security details */}
          <Card title="Security & Authentication" subtitle="Change Account Password">
            <SecuritySettings onSubmitPassword={handlePasswordSubmit} />
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Notifications */}
          <Card title="Notifications">
            <NotificationPreferences
              preferences={localSettings.notifications}
              onChange={handleNotifChange}
            />
          </Card>

          {/* Danger zone */}
          <Card title="Danger Zone" className="border-red-200/50">
            <div className="space-y-4 text-left">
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

      {/* Delete account confirmation */}
      <ConfirmationModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDeleteAccount}
        title="Delete Your Mechanic Account Permanently?"
        message="This action is absolute. You will lose access to your dispatch history logs, accumulated earnings records, and registered garage profile. FixMyRide cannot restore deleted profiles."
        confirmText="Yes, Delete My Account"
        cancelText="Cancel"
        variant="danger"
        isLoading={isDeleting}
      />
    </div>
  );
};

export default Settings;
