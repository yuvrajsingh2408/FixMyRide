import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useCustomer } from '../../context/CustomerContext';
import Card from '../../components/Card';
import InputField from '../../components/InputField';
import Button from '../../components/Button';
import { FaCar, FaPlus, FaCheck, FaArrowLeft } from 'react-icons/fa';

const AddVehicle = () => {
  const { addVehicle, updateVehicle, vehicles } = useCustomer();
  const navigate = useNavigate();
  const { id } = useParams(); // Holds vehicle ID if in Edit Mode
  const isEditMode = !!id;

  // Form fields
  const [formData, setFormData] = useState({
    type: 'SUV',
    brand: '',
    model: '',
    registrationNumber: '',
    fuelType: 'Electric',
    year: '',
    color: '',
    insuranceNumber: ''
  });

  // Client validation states
  const [errors, setErrors] = useState({});
  const [uploadName, setUploadName] = useState('');

  // Load details in edit mode
  useEffect(() => {
    if (isEditMode) {
      const vehicle = vehicles.find((v) => v.id === id);
      if (vehicle) {
        setFormData({
          type: vehicle.type,
          brand: vehicle.brand,
          model: vehicle.model,
          registrationNumber: vehicle.registrationNumber,
          fuelType: vehicle.fuelType,
          year: vehicle.year.toString(),
          color: vehicle.color,
          insuranceNumber: vehicle.insuranceNumber
        });
      } else {
        // Redirect if invalid ID
        navigate('/customer/vehicles');
      }
    }
  }, [id, isEditMode, vehicles, navigate]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleImageUploadUI = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadName(file.name);
    }
  };

  // Client Validation
  const validateForm = () => {
    const newErrors = {};
    if (!formData.brand.trim()) newErrors.brand = 'Brand is required.';
    if (!formData.model.trim()) newErrors.model = 'Model is required.';
    
    // Reg plate validation: e.g. AA-9999-ZZ or standard uppercase
    const regPattern = /^[A-Z0-9-]{3,12}$/i;
    if (!formData.registrationNumber.trim()) {
      newErrors.registrationNumber = 'Registration number is required.';
    } else if (!regPattern.test(formData.registrationNumber)) {
      newErrors.registrationNumber = 'Format must be alphanumeric, dashes allowed (3-12 characters).';
    }

    if (!formData.year.trim()) {
      newErrors.year = 'Year is required.';
    } else {
      const yearNum = parseInt(formData.year);
      const currentYear = new Date().getFullYear();
      if (isNaN(yearNum) || yearNum < 1980 || yearNum > currentYear + 1) {
        newErrors.year = `Must be a valid year between 1980 and ${currentYear + 1}.`;
      }
    }

    if (!formData.color.trim()) newErrors.color = 'Color is required.';
    if (!formData.insuranceNumber.trim()) newErrors.insuranceNumber = 'Insurance number is required.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (isEditMode) {
      updateVehicle(id, {
        ...formData,
        year: parseInt(formData.year)
      });
    } else {
      addVehicle({
        ...formData,
        year: parseInt(formData.year)
      });
    }

    navigate('/customer/vehicles');
  };

  return (
    <div className="space-y-6">
      {/* Header & Back Link */}
      <div className="flex flex-col gap-1.5">
        <button
          onClick={() => navigate('/customer/vehicles')}
          className="flex items-center gap-2 text-xs font-bold text-secondary-500 hover:text-primary-600 transition-colors self-start cursor-pointer"
        >
          <FaArrowLeft size={10} />
          <span>Back to Garage</span>
        </button>
        <h1 className="font-display font-black text-secondary-800 text-3xl mt-2">
          {isEditMode ? 'Edit Vehicle Details' : 'Register New Vehicle'}
        </h1>
        <p className="text-secondary-500 text-sm">
          {isEditMode ? 'Update configuration details or insurance terms.' : 'Fill in vehicle specs to configure emergency options.'}
        </p>
      </div>

      <Card title={isEditMode ? 'Update Vehicle' : 'Vehicle Specifications'}>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left/Middle input fields */}
            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Vehicle Type */}
              <div className="flex flex-col w-full gap-1.5">
                <label className="text-xs font-semibold text-secondary-700 tracking-wide font-display">
                  Vehicle Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full rounded-xl py-2.5 px-4 bg-white border border-secondary-200 text-sm text-secondary-800 focus:outline-none focus-ring"
                >
                  <option value="Sedan">Sedan</option>
                  <option value="SUV">SUV</option>
                  <option value="Electric">Electric Vehicle</option>
                  <option value="Truck">Truck</option>
                  <option value="Motorcycle">Motorcycle</option>
                </select>
              </div>

              {/* Fuel Type */}
              <div className="flex flex-col w-full gap-1.5">
                <label className="text-xs font-semibold text-secondary-700 tracking-wide font-display">
                  Fuel Type
                </label>
                <select
                  value={formData.fuelType}
                  onChange={(e) => handleInputChange('fuelType', e.target.value)}
                  className="w-full rounded-xl py-2.5 px-4 bg-white border border-secondary-200 text-sm text-secondary-800 focus:outline-none focus-ring"
                >
                  <option value="Petrol">Petrol</option>
                  <option value="Diesel">Diesel</option>
                  <option value="Electric">Electric</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>

              <InputField
                label="Brand / Make"
                id="brand"
                value={formData.brand}
                onChange={(e) => handleInputChange('brand', e.target.value)}
                error={errors.brand}
                placeholder="e.g. Tesla, Honda, Toyota"
                required
              />

              <InputField
                label="Model"
                id="model"
                value={formData.model}
                onChange={(e) => handleInputChange('model', e.target.value)}
                error={errors.model}
                placeholder="e.g. Model Y, Civic, Prius"
                required
              />

              <InputField
                label="License Registration Number"
                id="registrationNumber"
                value={formData.registrationNumber}
                onChange={(e) => handleInputChange('registrationNumber', e.target.value.toUpperCase())}
                error={errors.registrationNumber}
                placeholder="e.g. XY-9988-CA"
                required
              />

              <InputField
                label="Year of Manufacture"
                id="year"
                type="number"
                value={formData.year}
                onChange={(e) => handleInputChange('year', e.target.value)}
                error={errors.year}
                placeholder="e.g. 2023"
                required
              />

              <InputField
                label="Color"
                id="color"
                value={formData.color}
                onChange={(e) => handleInputChange('color', e.target.value)}
                error={errors.color}
                placeholder="e.g. Sonic Gray, Matte Black"
                required
              />

              <InputField
                label="Insurance Policy Number"
                id="insuranceNumber"
                value={formData.insuranceNumber}
                onChange={(e) => handleInputChange('insuranceNumber', e.target.value.toUpperCase())}
                error={errors.insuranceNumber}
                placeholder="e.g. INS-889021-Y"
                required
              />
            </div>

            {/* Right: Mock Image Uploader */}
            <div className="flex flex-col justify-center items-center p-6 border-2 border-dashed border-secondary-200 rounded-2xl bg-secondary-50/50 hover:bg-secondary-50 transition-colors">
              <FaCar size={40} className="text-secondary-300 mb-3" />
              <h5 className="text-xs font-bold text-secondary-700 font-display mb-1">
                Upload Vehicle Photo
              </h5>
              <p className="text-[10px] text-secondary-400 text-center mb-4 max-w-[150px]">
                PNG or JPG up to 5MB. Standard resolution is best.
              </p>
              
              <label className="cursor-pointer">
                <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-secondary-100 text-secondary-700 font-bold border border-secondary-200 rounded-xl text-xs shadow-xs transition-all">
                  Browse Files
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUploadUI}
                  className="hidden"
                />
              </label>

              {uploadName && (
                <div className="mt-3 flex items-center gap-1 text-[10px] text-emerald-600 font-bold">
                  <FaCheck /> {uploadName}
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-secondary-100 pt-5">
            <Button
              variant="outline"
              type="button"
              onClick={() => navigate('/customer/vehicles')}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              type="submit"
              icon={isEditMode ? FaCheck : FaPlus}
            >
              {isEditMode ? 'Save Changes' : 'Add Vehicle'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default AddVehicle;
