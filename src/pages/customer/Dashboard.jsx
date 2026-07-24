import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCustomer } from '../../context/CustomerContext';
import Card from '../../components/Card';
import StatsCard from '../../components/StatsCard';
import BookingCard from '../../components/BookingCard';
import EmptyState from '../../components/EmptyState';
import { LineChartWidget, BarChartWidget, PieChartWidget } from '../../components/shared/DashboardCharts';
import { FaWrench, FaCar, FaHistory, FaStar, FaExclamationTriangle, FaPlus, FaRoute, FaArrowRight } from 'react-icons/fa';

const Dashboard = () => {
  const { vehicles, history, activeBooking, activities, profile } = useCustomer();
  const navigate = useNavigate();

  // Stats computations
  const totalRequests = history.length + (activeBooking ? 1 : 0);
  const completedServices = history.filter((h) => h.status === 'Completed').length;
  const savedVehicles = vehicles.length;
  
  // Average rating computation
  const ratedHistory = history.filter((h) => h.rating > 0);
  const averageRating =
    ratedHistory.length > 0
      ? (ratedHistory.reduce((sum, h) => sum + h.rating, 0) / ratedHistory.length).toFixed(1)
      : '5.0';

  // Find primary vehicle
  const primaryVehicle = vehicles[0] ? `${vehicles[0].brand} ${vehicles[0].model}` : 'No Registered Vehicles';

  // Quick Action items configuration
  const quickActions = [
    {
      title: 'Request Rescue',
      desc: 'Instant roadside help dispatch',
      path: '/customer/request',
      icon: FaExclamationTriangle,
      color: 'bg-red-50 text-red-600 hover:bg-red-100'
    },
    {
      title: 'Add Vehicle',
      desc: 'Register a car to your garage',
      path: '/customer/vehicles/add',
      icon: FaPlus,
      color: 'bg-primary-50 text-primary-600 hover:bg-primary-100'
    },
    {
      title: 'Nearby Responders',
      desc: 'View online mechanics',
      path: activeBooking ? '/customer/mechanics' : '/customer/request',
      icon: FaWrench,
      color: 'bg-amber-50 text-amber-600 hover:bg-amber-100'
    },
    {
      title: 'Service Logs',
      desc: 'Check past ticket invoices',
      path: '/customer/history',
      icon: FaHistory,
      color: 'bg-slate-50 text-slate-600 hover:bg-slate-100'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner Card */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white rounded-3xl p-6 md:p-8 shadow-md relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none" />
        <div className="space-y-1.5 z-10">
          <h1 className="font-display font-black text-2xl md:text-3xl leading-tight">
            Welcome back, {profile.name.split(' ')[0]}!
          </h1>
          <p className="text-primary-100 text-xs md:text-sm max-w-md font-semibold leading-relaxed">
            All registered vehicles are covered under your membership. Your primary vehicle is: <span className="font-bold text-white underline">{primaryVehicle}</span>.
          </p>
        </div>
        <div className="z-10 flex gap-2">
          <Link to="/customer/request">
            <button className="px-5 py-2.5 bg-neutral-dark hover:bg-neutral-dark/90 text-white text-xs font-bold font-display rounded-xl shadow-md transition-all cursor-pointer">
              Request Emergency Help
            </button>
          </Link>
        </div>
      </div>

      {/* Grid: Stats cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatsCard title="Total Requests" value={totalRequests} icon={FaWrench} />
        <StatsCard title="Completed" value={completedServices} icon={FaHistory} />
        <StatsCard title="My Garage" value={savedVehicles} icon={FaCar} />
        <StatsCard title="Avg Rating" value={`${averageRating} ★`} icon={FaStar} />
      </div>

      {/* Grid: Main Dashboard content splitting */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Active Requests + Quick Actions */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Active Booking Segment */}
          {activeBooking ? (
            <BookingCard
              booking={activeBooking}
              vehicleName={vehicles.find((v) => v.id === activeBooking.vehicleId)?.brand + ' ' + vehicles.find((v) => v.id === activeBooking.vehicleId)?.model || 'Vehicle'}
            />
          ) : (
            <Card
              title="Active Service Requests"
              subtitle="Current road breakdown state"
              headerActions={
                <Link to="/customer/request" className="text-xs font-bold text-primary-500 hover:text-primary-600">
                  New Request
                </Link>
              }
            >
              <EmptyState
                title="No Active Emergency Dispatches"
                description="Your vehicles are registered and secure. Need immediate assistance? Request rescue right away."
                actionText="Request Assistance"
                onAction={() => navigate('/customer/request')}
                icon={FaWrench}
              />
            </Card>
          )}

          {/* Quick Actions Tiles Grid */}
          <div className="space-y-3">
            <h3 className="font-display font-black text-secondary-800 text-lg">Quick Actions</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(quickActions || []).map((act) => {
                const Icon = act.icon;
                return (
                  <Link
                    key={act.title}
                    to={act.path}
                    className="p-5 bg-white border border-secondary-200/60 rounded-2xl flex items-center gap-4 hover:shadow-md hover:border-secondary-300 transition-all cursor-pointer group"
                  >
                    <div className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${act.color}`}>
                      <Icon size={18} />
                    </div>
                    <div className="space-y-0.5">
                      <h4 className="font-display font-bold text-secondary-800 text-sm group-hover:text-primary-600 transition-colors">
                        {act.title}
                      </h4>
                      <p className="text-[11px] text-secondary-400 font-semibold">{act.desc}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Upcoming Reminder + Recent Activity logs */}
        <div className="space-y-6">
          {/* Service Reminders Card */}
          <Card title="Upcoming Reminders" subtitle="Preventative vehicle services">
            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <div className="h-2 w-2 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                <div>
                  <h5 className="text-xs font-bold text-secondary-800 font-display">Honda Civic Oil Change</h5>
                  <p className="text-[10px] text-secondary-400 mt-0.5">Due in 12 days (Estimated: 10/07/2026)</p>
                </div>
              </div>

              <div className="flex gap-3 items-start border-t border-secondary-100 pt-3">
                <div className="h-2 w-2 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                <div>
                  <h5 className="text-xs font-bold text-secondary-800 font-display">Tesla Insurance Renewal</h5>
                  <p className="text-[10px] text-secondary-400 mt-0.5">Due in 15 days (Policy ends: 13/07/2026)</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Recent Activity timeline logs */}
          <Card title="Recent Activity" subtitle="Your portal timeline logs">
            <div className="space-y-4 relative pl-3 border-l-2 border-secondary-100">
              {(activities || []).slice(0, 4).map((act) => (
                <div key={act.id} className="relative space-y-0.5 pb-2">
                  {/* Point bullet */}
                  <div className="absolute -left-[17px] top-1.5 h-2 w-2 rounded-full bg-primary-500 ring-4 ring-white" />
                  <p className="text-xs text-secondary-700 font-semibold leading-snug">{act.text}</p>
                  <p className="text-[10px] text-secondary-400 font-semibold uppercase">{act.date}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Reusable Analytics Charts Widgets Row */}
      <div className="space-y-3">
        <h3 className="font-display font-black text-secondary-800 text-lg">System Analytics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <LineChartWidget />
          <BarChartWidget />
          <PieChartWidget />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
