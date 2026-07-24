import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaWrench, FaTruckPickup, FaCarCrash, FaBolt, FaGasPump, FaKey, FaCheck } from 'react-icons/fa';
import Card from '../../components/Card';
import Button from '../../components/Button';

/**
 * Public Services Catalog Page
 */
const Services = () => {
  const navigate = useNavigate();

  const servicesList = [
    {
      title: 'Breakdown Repair',
      description: 'On-site diagnosis and rapid adjustments for engine overheating, belt replacements, minor wiring, alternator diagnostic, and fluid leaks.',
      icon: FaWrench,
      price: 'Starting at $85',
      eta: '15-20 mins',
      color: 'text-blue-600 bg-blue-50',
      features: ['On-site computer diagnostic', 'Minor belt & pipe repairs', 'Radiator coolant refills']
    },
    {
      title: 'Towing Services',
      description: 'Damage-free flatbed or wheel-lift towing for sedans, high-end electric vehicles (Tesla/others), SUVs, and heavy duty trucks to chosen service centers.',
      icon: FaTruckPickup,
      price: 'Flat $65 + $3.50/mile',
      eta: '18-25 mins',
      color: 'text-indigo-600 bg-indigo-50',
      features: ['Flatbed towing availability', 'Multi-car assistance options', 'Insurance claim details provided']
    },
    {
      title: 'Flat Tyre Fix',
      description: 'Safe highway tire replacement. If you have a spare wheel, we will install it on the spot; if not, we can repair the puncture or tow you.',
      icon: FaCarCrash,
      price: 'Starting at $55',
      eta: '10-15 mins',
      color: 'text-amber-600 bg-amber-50',
      features: ['Spare wheel replacements', 'Rapid tyre patching', 'Air pressure adjustments']
    },
    {
      title: 'Battery Jump Start',
      description: 'Jump-starting low batteries using high-voltage gear. If your battery is dead, our technician can deliver and install a brand new battery.',
      icon: FaBolt,
      price: 'Starting at $49',
      eta: '10-12 mins',
      color: 'text-rose-600 bg-rose-50',
      features: ['Fast jump starts (12V/24V)', 'Battery cell diagnostic', 'New battery installation onsite']
    },
    {
      title: 'Fuel Delivery',
      description: 'Stranded without gas? We will dispatch a technician with up to 3 gallons of regular unleaded, premium unleaded, or diesel fuel.',
      icon: FaGasPump,
      price: 'Starting at $45 + fuel cost',
      eta: '12-15 mins',
      color: 'text-emerald-600 bg-emerald-50',
      features: ['Unleaded & Premium fuel', 'Diesel fuel dispatch options', 'Safety funnel & check']
    },
    {
      title: 'Lockout Assistance',
      description: 'Locked your keys in your car? Our certified automotive locksmiths use specialized scratch-free entry kits to pop open doors safely.',
      icon: FaKey,
      price: 'Starting at $60',
      eta: '12-18 mins',
      color: 'text-teal-600 bg-teal-50',
      features: ['Damage-free entry methods', 'Key fob diagnostics', 'Trunk entry assistance']
    }
  ];

  return (
    <div className="bg-background min-h-screen">
      
      {/* 1. Header Banner */}
      <section className="py-20 bg-slate-900 text-white relative text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-4">
          <span className="text-xs font-bold text-primary-400 uppercase tracking-widest font-display">
            Our Catalog
          </span>
          <h1 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
            Premium Roadside Solutions
          </h1>
          <p className="text-sm sm:text-base text-secondary-400 max-w-xl mx-auto leading-relaxed">
            Review detailed descriptions, price models, and ETA estimates for our full suite of roadside dispatch services.
          </p>
        </div>
      </section>

      {/* 2. Detailed Cards Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {(servicesList || []).map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <Card
                key={idx}
                className="flex flex-col justify-between h-full p-2"
                title={srv.title}
                headerActions={
                  <span className="text-xs font-bold font-display px-2.5 py-1 bg-secondary-100 text-secondary-750 rounded-lg">
                    {srv.eta}
                  </span>
                }
                hoverable
              >
                <div className="space-y-4">
                  <span className={`p-3 rounded-2xl inline-block ${srv.color} -mt-2`}>
                    <Icon size={20} />
                  </span>
                  
                  <p className="text-xs text-secondary-500 leading-relaxed">
                    {srv.description}
                  </p>

                  <div className="py-2 border-y border-secondary-100">
                    <p className="text-xs font-semibold text-secondary-400">Estimated Cost</p>
                    <p className="text-sm font-black text-secondary-800 font-display mt-0.5">{srv.price}</p>
                  </div>

                  <ul className="space-y-2">
                    {(srv?.features || []).map((feat, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-secondary-600">
                        <FaCheck className="text-emerald-500 shrink-0" size={10} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6">
                  <Button
                    onClick={() => navigate('/signup')}
                    variant="primary"
                    className="w-full text-xs font-bold"
                  >
                    Select & Book Service
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

    </div>
  );
};

export default Services;
