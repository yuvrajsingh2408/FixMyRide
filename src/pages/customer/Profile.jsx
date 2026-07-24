import React, { useState } from 'react';
import { useCustomer } from '../../context/CustomerContext';
import Card from '../../components/Card';
import InputField from '../../components/InputField';
import Button from '../../components/Button';
import { FaUser, FaMapMarkerAlt, FaShieldAlt, FaCheckCircle } from 'react-icons/fa';

const Profile = () => {
  const { profile, updateProfile } = useCustomer();
  const [activeTab, setActiveTab] = useState('personal'); // 'personal' | 'addresses' | 'emergency'

  // Form states initialized from context
  const [personalFields, setPersonalFields] = useState({
    name: profile.name,
    email: profile.email,
    phone: profile.phone,
    secondaryEmail: profile.secondaryEmail
  });

  const [addressFields, setAddressFields] = useState({
    address: profile.address,
    billingAddress: profile.billingAddress
  });

  const [emergencyFields, setEmergencyFields] = useState({
    emergencyContactName: profile.emergencyContactName,
    emergencyContactRelationship: profile.emergencyContactRelationship,
    emergencyContactPhone: profile.emergencyContactPhone
  });

  // Success indicator message
  const [successMsg, setSuccessMsg] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    setSuccessMsg('');

    let updatedData = {};
    if (activeTab === 'personal') updatedData = { ...personalFields };
    if (activeTab === 'addresses') updatedData = { ...addressFields };
    if (activeTab === 'emergency') updatedData = { ...emergencyFields };

    // Push modifications to customer context
    updateProfile(updatedData);

    setSuccessMsg('Profile settings updated successfully!');
    setTimeout(() => {
      setSuccessMsg('');
    }, 3000);
  };

  const tabs = [
    { id: 'personal', label: 'Personal Information', icon: FaUser },
    { id: 'addresses', label: 'Saved Addresses', icon: FaMapMarkerAlt },
    { id: 'emergency', label: 'Emergency Contacts', icon: FaShieldAlt }
  ];

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col gap-1.5">
        <h1 className="font-display font-black text-secondary-800 text-3xl">Profile Settings</h1>
        <p className="text-secondary-500 text-sm">Update your account credentials, billing locations, and emergency contacts.</p>
      </div>

      {/* Tabs Menu */}
      <div className="flex border-b border-secondary-200">
        {(tabs || []).map((tab) => {
          const Icon = tab.icon;
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setSuccessMsg('');
              }}
              className={`flex items-center gap-2 px-5 py-3.5 border-b-2 text-xs font-bold font-display transition-all cursor-pointer ${
                isSelected
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-secondary-400 hover:text-secondary-700 hover:border-secondary-300'
              }`}
            >
              <Icon size={13} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Forms Area */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <Card title={tabs.find((t) => t.id === activeTab)?.label}>
            <form onSubmit={handleSave} className="space-y-5">
              {/* Personal Info Tab */}
              {activeTab === 'personal' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField
                      label="Full Name"
                      id="profile-name"
                      value={personalFields.name}
                      onChange={(e) => setPersonalFields({ ...personalFields, name: e.target.value })}
                      required
                    />
                    <InputField
                      label="Primary Email"
                      id="profile-email"
                      type="email"
                      value={personalFields.email}
                      onChange={(e) => setPersonalFields({ ...personalFields, email: e.target.value })}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField
                      label="Phone Number"
                      id="profile-phone"
                      value={personalFields.phone}
                      onChange={(e) => setPersonalFields({ ...personalFields, phone: e.target.value })}
                      required
                    />
                    <InputField
                      label="Secondary Email Address"
                      id="profile-sec-email"
                      type="email"
                      value={personalFields.secondaryEmail}
                      onChange={(e) => setPersonalFields({ ...personalFields, secondaryEmail: e.target.value })}
                    />
                  </div>
                </div>
              )}

              {/* Addresses Tab */}
              {activeTab === 'addresses' && (
                <div className="space-y-4">
                  <InputField
                    label="Home Address"
                    id="profile-address"
                    value={addressFields.address}
                    onChange={(e) => setAddressFields({ ...addressFields, address: e.target.value })}
                    placeholder="e.g. 128 Ocean Drive, Miami, FL"
                    required
                  />
                  <InputField
                    label="Billing Address"
                    id="profile-billing"
                    value={addressFields.billingAddress}
                    onChange={(e) => setAddressFields({ ...addressFields, billingAddress: e.target.value })}
                    placeholder="e.g. 128 Ocean Drive, Miami, FL"
                    required
                  />
                </div>
              )}

              {/* Emergency Contacts Tab */}
              {activeTab === 'emergency' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField
                      label="Emergency Contact Name"
                      id="emergency-name"
                      value={emergencyFields.emergencyContactName}
                      onChange={(e) => setEmergencyFields({ ...emergencyFields, emergencyContactName: e.target.value })}
                      placeholder="e.g. Jane Doe"
                      required
                    />
                    <InputField
                      label="Relationship"
                      id="emergency-rel"
                      value={emergencyFields.emergencyContactRelationship}
                      onChange={(e) => setEmergencyFields({ ...emergencyFields, emergencyContactRelationship: e.target.value })}
                      placeholder="e.g. Spouse, Friend, Parent"
                      required
                    />
                  </div>
                  <InputField
                    label="Emergency Contact Phone"
                    id="emergency-phone"
                    value={emergencyFields.emergencyContactPhone}
                    onChange={(e) => setEmergencyFields({ ...emergencyFields, emergencyContactPhone: e.target.value })}
                    placeholder="e.g. +1 (555) 890-4321"
                    required
                  />
                </div>
              )}

              {successMsg && (
                <div className="flex items-center gap-2 text-xs text-emerald-600 font-bold">
                  <FaCheckCircle /> {successMsg}
                </div>
              )}

              <div className="flex justify-end pt-2 border-t border-secondary-100">
                <Button type="submit" variant="primary">
                  Save Changes
                </Button>
              </div>
            </form>
          </Card>
        </div>

        {/* Member Card Side Panel */}
        <div className="space-y-6">
          <Card title="Coverage Details" subtitle="Active membership benefits">
            <div className="space-y-4 text-xs font-semibold text-secondary-500">
              <div className="p-4 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-100 flex justify-between items-center">
                <div>
                  <p className="text-[10px] text-emerald-600 uppercase font-black tracking-widest font-display">Status</p>
                  <p className="font-extrabold text-sm mt-0.5">Premium Coverage</p>
                </div>
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>

              <div className="space-y-2 pt-2 text-secondary-500">
                <div className="flex justify-between">
                  <span>Free Towing limit</span>
                  <span className="text-secondary-800 font-bold">Up to 15 miles</span>
                </div>
                <div className="flex justify-between border-t border-secondary-100/50 pt-2">
                  <span>Registered Garage limit</span>
                  <span className="text-secondary-800 font-bold">Unlimited vehicles</span>
                </div>
                <div className="flex justify-between border-t border-secondary-100/50 pt-2">
                  <span>Response tier</span>
                  <span className="text-secondary-800 font-bold">Priority dispatch</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;
