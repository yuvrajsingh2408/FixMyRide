import React, { useState } from 'react';
import { useMechanic } from '../../context/MechanicContext';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { FaCalendarAlt, FaMapMarkedAlt, FaCar, FaClock, FaCheckCircle } from 'react-icons/fa';

const Availability = () => {
  const { isOnline, setIsOnline, availability, setAvailability } = useMechanic();

  const [hours, setHours] = useState(availability.workingHours);
  const [emergency, setEmergency] = useState(availability.emergencyAvailability);
  const [success, setSuccess] = useState(false);

  // Lists configurations
  const availableZones = ['Downtown', 'Northside', 'West End', 'Metro Highway', 'Southside', 'Airport Route'];
  const [zones, setZones] = useState(availability.serviceAreas);

  const vehicleModels = ['Sedans', 'SUVs', 'Light Trucks', 'Motorcycles', 'Heavy Vehicles', 'Electric Vehicles'];
  const [vehicles, setVehicles] = useState(availability.vehicleTypes);

  const handleZoneToggle = (zone) => {
    setZones((prev) =>
      prev.includes(zone) ? prev.filter((z) => z !== zone) : [...prev, zone]
    );
  };

  const handleVehicleToggle = (veh) => {
    setVehicles((prev) =>
      prev.includes(veh) ? prev.filter((v) => v !== veh) : [...prev, veh]
    );
  };

  const handleSave = (e) => {
    e.preventDefault();
    setAvailability({
      workingHours: hours,
      serviceAreas: zones,
      vehicleTypes: vehicles,
      emergencyAvailability: emergency
    });
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col gap-1.5 text-left">
        <h1 className="font-display font-black text-secondary-800 text-3xl">Availability Settings</h1>
        <p className="text-secondary-500 text-sm">Configure your service hours, response zones, and supported vehicle metrics.</p>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
        {/* Availability details cards (2/3 col) */}
        <div className="md:col-span-2 space-y-6">
          {/* Service areas */}
          <Card title="Response Service Zones" subtitle="Checkbox areas where you accept dispatches">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-1 font-semibold text-xs text-secondary-600">
              {(availableZones || []).map((zone) => {
                const checked = zones.includes(zone);
                return (
                  <label key={zone} className="flex items-center gap-2 cursor-pointer hover:text-secondary-800">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleZoneToggle(zone)}
                      className="h-4 w-4 rounded border-secondary-300 text-orange-500 focus:ring-orange-500 cursor-pointer"
                    />
                    <span>{zone}</span>
                  </label>
                );
              })}
            </div>
          </Card>

          {/* Supported vehicles */}
          <Card title="Supported Vehicles" subtitle="Select categories you are certified to rescue">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-1 font-semibold text-xs text-secondary-600">
              {(vehicleModels || []).map((veh) => {
                const checked = vehicles.includes(veh);
                return (
                  <label key={veh} className="flex items-center gap-2 cursor-pointer hover:text-secondary-800">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleVehicleToggle(veh)}
                      className="h-4 w-4 rounded border-secondary-300 text-orange-500 focus:ring-orange-500 cursor-pointer"
                    />
                    <span>{veh}</span>
                  </label>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Right side options panel (1/3 col) */}
        <div className="space-y-6">
          {/* Status availability and hours */}
          <Card title="Shift Details" subtitle="Toggle online statuses">
            <div className="space-y-4">
              {/* Online switch */}
              <div className="flex justify-between items-center pb-3.5 border-b border-secondary-100">
                <div>
                  <h4 className="font-bold text-secondary-800 text-xs">Work Status</h4>
                  <p className="text-[10px] text-secondary-400 mt-0.5">Toggle online for live calls</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isOnline}
                    onChange={(e) => setIsOnline(e.target.checked)}
                    className="sr-only peer cursor-pointer"
                  />
                  <div className="w-9 h-5 bg-secondary-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-secondary-300 after:border after:rounded-full after:height-4 after:h-4 after:w-4 after:transition-all peer-checked:bg-orange-500" />
                </label>
              </div>

              {/* Working hours input */}
              <div className="space-y-1 text-xs">
                <span className="text-secondary-455 font-bold">Standard Shift Hours</span>
                <input
                  type="text"
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                  placeholder="e.g. 8:00 AM - 10:00 PM"
                  className="w-full rounded-xl py-2 px-3 bg-secondary-50 border border-secondary-200 text-xs text-secondary-800 focus:outline-none focus-ring font-bold"
                />
              </div>

              {/* Emergency switch */}
              <div className="flex justify-between items-center pt-2">
                <div>
                  <h4 className="font-bold text-secondary-800 text-xs">Emergency Callouts</h4>
                  <p className="text-[10px] text-secondary-400 mt-0.5">Accept midnight SOS calls</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={emergency}
                    onChange={(e) => setEmergency(e.target.checked)}
                    className="sr-only peer cursor-pointer"
                  />
                  <div className="w-9 h-5 bg-secondary-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-secondary-300 after:border after:rounded-full after:height-4 after:h-4 after:w-4 after:transition-all peer-checked:bg-orange-500" />
                </label>
              </div>

              {success && (
                <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold justify-center pt-1 animate-pulse">
                  <FaCheckCircle /> Shifts updated successfully!
                </div>
              )}

              <div className="pt-2">
                <Button type="submit" variant="primary" className="w-full text-xs py-2.5">
                  Save Shifts Settings
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </form>
    </div>
  );
};

export default Availability;
