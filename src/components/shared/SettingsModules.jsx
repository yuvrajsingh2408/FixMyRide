import React, { useState } from 'react';
import { FaMoon, FaSun, FaGlobe, FaLock, FaCheckCircle } from 'react-icons/fa';
import InputField from '../InputField';
import Button from '../Button';

/**
 * Reusable Theme Settings Component
 */
export const ThemeSettings = ({ theme = 'light', onToggle }) => {
  return (
    <div className="flex justify-between items-center pb-4 border-b border-secondary-100">
      <div>
        <h4 className="font-bold text-secondary-800 text-sm">Theme Preference</h4>
        <p className="text-xs text-secondary-400">Toggle between Light and Dark interface modes</p>
      </div>
      <button
        onClick={onToggle}
        className="flex items-center gap-2 px-4 py-2 bg-secondary-50 hover:bg-secondary-100 border border-secondary-200 text-secondary-700 font-bold font-display rounded-xl text-xs cursor-pointer transition-all"
      >
        {theme === 'light' ? (
          <>
            <FaMoon size={12} /> Dark Mode
          </>
        ) : (
          <>
            <FaSun size={12} className="text-amber-500 animate-spin-slow" /> Light Mode
          </>
        )}
      </button>
    </div>
  );
};

/**
 * Reusable Language Settings Component
 */
export const LanguageSettings = ({ language = 'English', onChange }) => {
  const languages = ['English', 'Spanish', 'French', 'German'];

  return (
    <div className="flex justify-between items-center py-4 border-b border-secondary-100">
      <div>
        <h4 className="font-bold text-secondary-800 text-sm">Language</h4>
        <p className="text-xs text-secondary-400">Select language for notifications and ticket sheets</p>
      </div>
      <div className="flex items-center gap-2">
        <FaGlobe className="text-secondary-400" size={13} />
        <select
          value={language}
          onChange={(e) => onChange(e.target.value)}
          className="rounded-xl px-3 py-1.5 bg-white border border-secondary-200 text-xs font-bold text-secondary-700 cursor-pointer focus:outline-none focus-ring"
        >
          {languages.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

/**
 * Reusable Privacy Settings Component
 */
export const PrivacySettings = ({ privacy = {}, onChange }) => {
  const handleToggle = (key) => {
    onChange({ ...privacy, [key]: !privacy[key] });
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center pb-4 border-b border-secondary-100">
        <div>
          <h4 className="font-bold text-secondary-800 text-sm">Location Sharing</h4>
          <p className="text-xs text-secondary-400">Share live GPS location with dispatched mechanics</p>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={privacy.locationSharing}
            onChange={() => handleToggle('locationSharing')}
            className="sr-only peer cursor-pointer"
          />
          <div className="w-9 h-5 bg-secondary-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-secondary-300 after:border after:rounded-full after:height-4 after:h-4 after:w-4 after:transition-all peer-checked:bg-primary-500" />
        </label>
      </div>

      <div className="flex justify-between items-center">
        <div>
          <h4 className="font-bold text-secondary-800 text-sm">Public Profile visibility</h4>
          <p className="text-xs text-secondary-400">Let online mechanics check your star ratings history</p>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={privacy.profileVisible}
            onChange={() => handleToggle('profileVisible')}
            className="sr-only peer cursor-pointer"
          />
          <div className="w-9 h-5 bg-secondary-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-secondary-300 after:border after:rounded-full after:height-4 after:h-4 after:w-4 after:transition-all peer-checked:bg-primary-500" />
        </label>
      </div>
    </div>
  );
};

/**
 * Reusable Notification Preferences Component
 */
export const NotificationPreferences = ({ preferences = {}, onChange }) => {
  const handleToggle = (key) => {
    onChange({ ...preferences, [key]: !preferences[key] });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-secondary-400">Select platforms where alerts are dispatched.</p>
      
      <div className="space-y-3.5 pt-2">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={preferences.email}
            onChange={() => handleToggle('email')}
            className="h-4 w-4 rounded border-secondary-300 text-primary-600 focus:ring-primary-500 cursor-pointer"
          />
          <div>
            <p className="text-xs font-bold text-secondary-800">Email Updates</p>
            <p className="text-[10px] text-secondary-400">Receive invoices and diagnostic sheets</p>
          </div>
        </label>

        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={preferences.push}
            onChange={() => handleToggle('push')}
            className="h-4 w-4 rounded border-secondary-300 text-primary-600 focus:ring-primary-500 cursor-pointer"
          />
          <div>
            <p className="text-xs font-bold text-secondary-800">Push App Notifications</p>
            <p className="text-[10px] text-secondary-400">Live arrival status mapping, responder chats</p>
          </div>
        </label>

        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={preferences.sms}
            onChange={() => handleToggle('sms')}
            className="h-4 w-4 rounded border-secondary-300 text-primary-600 focus:ring-primary-500 cursor-pointer"
          />
          <div>
            <p className="text-xs font-bold text-secondary-800">SMS / Text Notifications</p>
            <p className="text-[10px] text-secondary-400">Emergency tracking links and mechanic numbers</p>
          </div>
        </label>
      </div>
    </div>
  );
};

/**
 * Reusable Security settings Change Password Form Component
 */
export const SecuritySettings = ({ onSubmitPassword }) => {
  const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!passwords.current || !passwords.new || !passwords.confirm) {
      setError('All fields are required.');
      return;
    }

    if (passwords.new.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (passwords.new !== passwords.confirm) {
      setError('New passwords do not match.');
      return;
    }

    if (onSubmitPassword) {
      onSubmitPassword(passwords);
    }
    
    setSuccess('Password updated successfully!');
    setPasswords({ current: '', new: '', confirm: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <InputField
          label="Current Password"
          id="sec-current"
          type="password"
          value={passwords.current}
          onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
          placeholder="••••••••"
          required
        />
        <InputField
          label="New Password"
          id="sec-new"
          type="password"
          value={passwords.new}
          onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
          placeholder="Min 6 characters"
          required
        />
        <InputField
          label="Confirm Password"
          id="sec-confirm"
          type="password"
          value={passwords.confirm}
          onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
          placeholder="••••••••"
          required
        />
      </div>

      {error && <p className="text-xs text-red-500 font-bold">{error}</p>}
      {success && (
        <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold">
          <FaCheckCircle /> {success}
        </div>
      )}

      <div className="flex justify-end">
        <Button type="submit" variant="primary" icon={FaLock}>
          Update Password
        </Button>
      </div>
    </form>
  );
};
