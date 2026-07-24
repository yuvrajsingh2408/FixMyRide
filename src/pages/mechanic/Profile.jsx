import React, { useState } from 'react';
import { useMechanic } from '../../context/MechanicContext';
import Card from '../../components/Card';
import InputField from '../../components/InputField';
import Button from '../../components/Button';
import { FaUserCircle, FaUpload, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';

const Profile = () => {
  const { profile, setProfile } = useMechanic();

  const [formData, setFormData] = useState({
    name: profile.name,
    email: profile.email,
    phone: profile.phone,
    experience: profile.experience,
    garageName: profile.garageName,
    baseCallout: profile.serviceCharges.baseCallout,
    towingPerMile: profile.serviceCharges.towingPerMile
  });

  const [skillsText, setSkillsText] = useState(profile.skills.join(', '));
  const [certsText, setCertsText] = useState(profile.certifications.join(', '));

  const [success, setSuccess] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    setProfile({
      ...profile,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      experience: formData.experience,
      garageName: formData.garageName,
      skills: skillsText.split(',').map((s) => s.trim()).filter(Boolean),
      certifications: certsText.split(',').map((c) => c.trim()).filter(Boolean),
      serviceCharges: {
        baseCallout: parseFloat(formData.baseCallout) || 0,
        towingPerMile: parseFloat(formData.towingPerMile) || 0
      }
    });

    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const handleMockUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    setUploadedFile('');
    setTimeout(() => {
      setUploading(false);
      setUploadedFile(file.name);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col gap-1.5 text-left">
        <h1 className="font-display font-black text-secondary-800 text-3xl">Specialist Profile</h1>
        <p className="text-secondary-500 text-sm">Configure your fleet rescue charges, certifications, and service credentials.</p>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left">
        {/* Profile parameters (2/3 col) */}
        <div className="lg:col-span-2 space-y-6">
          {/* General info */}
          <Card title="Personal & Professional Profile">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                label="Full Name"
                id="prof-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
              <InputField
                label="Email Address"
                id="prof-email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
              <InputField
                label="Mobile Phone"
                id="prof-phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
              />
              <InputField
                label="Experience Statement"
                id="prof-exp"
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                required
              />
            </div>
          </Card>

          {/* Garage Details & Charges */}
          <Card title="Garage Details & Callout Fees">
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-1">
                  <InputField
                    label="Garage Registered Name"
                    id="prof-garage"
                    value={formData.garageName}
                    onChange={(e) => setFormData({ ...formData, garageName: e.target.value })}
                    required
                  />
                </div>
                <InputField
                  label="Base Callout Fee ($)"
                  id="prof-base"
                  type="number"
                  value={formData.baseCallout}
                  onChange={(e) => setFormData({ ...formData, baseCallout: e.target.value })}
                  required
                />
                <InputField
                  label="Towing Fee ($ per mile)"
                  id="prof-tow"
                  type="number"
                  value={formData.towingPerMile}
                  onChange={(e) => setFormData({ ...formData, towingPerMile: e.target.value })}
                  required
                />
              </div>

              {/* Skills text */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-secondary-700 tracking-wide font-display">Specialized Skills (Comma separated)</label>
                <input
                  type="text"
                  value={skillsText}
                  onChange={(e) => setSkillsText(e.target.value)}
                  className="w-full rounded-xl py-2.5 px-4 bg-secondary-50 border border-secondary-200 text-xs text-secondary-800 focus:outline-none focus-ring font-semibold"
                />
              </div>

              {/* Certifications */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-secondary-700 tracking-wide font-display">Certifications (Comma separated)</label>
                <input
                  type="text"
                  value={certsText}
                  onChange={(e) => setCertsText(e.target.value)}
                  className="w-full rounded-xl py-2.5 px-4 bg-secondary-50 border border-secondary-200 text-xs text-secondary-800 focus:outline-none focus-ring font-semibold"
                />
              </div>
            </div>
          </Card>
        </div>

        {/* Right column upload docs (1/3 col) */}
        <div className="space-y-6">
          <Card title="License Verification" subtitle="Upload specialist certificates (UI only)">
            <div className="space-y-4 text-xs font-semibold text-secondary-500">
              <p className="text-[10px] text-secondary-400">Please upload your ASE master certified documents or motor driver authorization certificates.</p>
              
              {/* File upload trigger button */}
              <div className="border-2 border-dashed border-secondary-200 hover:border-orange-500 rounded-2xl p-5 text-center transition-all cursor-pointer relative">
                <input
                  type="file"
                  accept=".pdf,.jpg,.png"
                  onChange={handleMockUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <FaUpload className="mx-auto text-secondary-300 mb-2" size={24} />
                <span className="text-[10px] text-secondary-500">Click to upload PDF, JPG, or PNG</span>
              </div>

              {uploading && (
                <p className="text-[10px] text-orange-500 animate-pulse font-bold text-center">Uploading verification proof...</p>
              )}

              {uploadedFile && (
                <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl flex items-center gap-1.5">
                  <FaCheckCircle className="text-emerald-600" />
                  <span className="truncate flex-1 text-[10px] font-bold">{uploadedFile} uploaded!</span>
                </div>
              )}

              {success && (
                <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold justify-center animate-pulse">
                  <FaCheckCircle /> Profile saved successfully!
                </div>
              )}

              <Button type="submit" variant="primary" className="w-full text-xs py-2.5">
                Save Profile Parameters
              </Button>
            </div>
          </Card>
        </div>
      </form>
    </div>
  );
};

export default Profile;
