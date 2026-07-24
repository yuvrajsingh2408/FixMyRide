import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useMechanic } from '../../context/MechanicContext';
import Card from '../../components/Card';
import StatsCard from '../../components/StatsCard';
import { LineChartWidget, BarChartWidget, PieChartWidget } from '../../components/shared/DashboardCharts';
import { FaWrench, FaTools, FaCheckCircle, FaCoins, FaStar, FaHistory, FaCalendarCheck, FaClock } from 'react-icons/fa';

const Dashboard = () => {
  const { profile, incomingRequests, activeJobs, history, earnings, reviews } = useMechanic();
  const navigate = useNavigate();

  // Compute states
  const totalRequests = incomingRequests.length;
  const activeCount = activeJobs.length;
  const completedCount = history.filter((h) => h.status === 'Completed').length;
  
  const avgRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : '5.0';

  const upcomingJobs = [
    { id: 'FMR-U1', customer: 'Steve Rogers', vehicle: 'Chevrolet Camaro (1967)', time: 'Tomorrow, 9:00 AM', service: 'Brake Inspection' },
    { id: 'FMR-U2', customer: 'Natasha Romanoff', vehicle: 'Corvette Stingray', time: 'June 30, 2:00 PM', service: 'Battery Diagnostic' }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Greeting Banner */}
      <div className="bg-gradient-to-r from-orange-600 to-amber-700 text-white rounded-3xl p-6 md:p-8 shadow-md relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none" />
        <div className="space-y-1.5 z-10 text-left">
          <h1 className="font-display font-black text-2xl md:text-3xl leading-tight">
            Welcome Back, {profile.name.split(' ')[0]}!
          </h1>
          <p className="text-orange-100 text-xs md:text-sm max-w-md font-semibold leading-relaxed">
            {profile.garageName} is currently online. You have <span className="font-bold text-white underline">{totalRequests} incoming dispatch requests</span> pending.
          </p>
        </div>
        <div className="z-10">
          <Link to="/mechanic/requests">
            <button className="px-5 py-2.5 bg-neutral-dark hover:bg-neutral-dark/90 text-white text-xs font-bold font-display rounded-xl shadow-md transition-all cursor-pointer">
              View Request Desk
            </button>
          </Link>
        </div>
      </div>

      {/* Grid statistics cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatsCard title="Incoming Requests" value={totalRequests} icon={FaWrench} />
        <StatsCard title="Active Jobs" value={activeCount} icon={FaTools} />
        <StatsCard title="Completed Jobs" value={completedCount} icon={FaCheckCircle} />
        <StatsCard title="Avg Rating" value={`${avgRating} ★`} icon={FaStar} />
      </div>

      {/* Quick Earnings stats widgets */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatsCard title="Today's Earnings" value={`$${earnings.today.toFixed(2)}`} icon={FaCoins} />
        <StatsCard title="Monthly Earnings" value={`$${earnings.month.toFixed(2)}`} icon={FaCoins} />
        <StatsCard title="Pending Payments" value={`$${earnings.pending.toFixed(2)}`} icon={FaClock} />
        <StatsCard title="Supported Models" value={profile.skills.length} icon={FaWrench} />
      </div>

      {/* Analytics Charts Widgets Grid */}
      <div className="space-y-3">
        <h3 className="font-display font-black text-secondary-800 text-lg text-left">Performance Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <LineChartWidget
            title="Weekly Earnings Trends"
            data={[200, 350, 290, 500, 480, 680, 580]}
            labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']}
          />
          <BarChartWidget
            title="Completed Rescues"
            data={[4, 7, 5, 8, 9]}
            labels={['Towing', 'Battery', 'Tyre', 'Fuel', 'Lockout']}
          />
          <PieChartWidget
            title="Customer Ratings Shares"
            data={[70, 20, 10]}
            labels={['5★ Star', '4★ Star', '3★ Star']}
            colors={['#10b981', '#3b82f6', '#f59e0b']}
          />
        </div>
      </div>

      {/* Dashboard Sub-content Row split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Active and Today's Jobs (2/3 col) */}
        <div className="lg:col-span-2 space-y-6 text-left">
          <Card title="Active Jobs Tracker" subtitle="Ongoing roadside assists">
            {(!activeJobs || activeJobs.length === 0) ? (
              <p className="text-xs text-secondary-400 font-semibold py-4 text-center">No active jobs in progress. Check the incoming request queue.</p>
            ) : (
              <div className="space-y-3">
                {(activeJobs || []).map((job) => (
                  <div key={job.id} className="p-4 bg-secondary-50 border border-secondary-200/50 rounded-2xl flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold text-secondary-855">{job.customerName}</p>
                      <p className="text-[10px] text-secondary-400 font-semibold mt-0.5">{job.breakdownType} • {job.vehicle}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] font-black uppercase bg-primary-100 text-primary-750 px-2 py-0.5 rounded font-display tracking-wider">
                        {job.status}
                      </span>
                      <p className="text-[9px] text-secondary-400 mt-1">ETA: {job.eta}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Upcoming scheduled appointments */}
          <Card title="Scheduled Prev-Services" subtitle="Upcoming maintenance jobs">
            <div className="space-y-3">
              {(upcomingJobs || []).map((job) => (
                <div key={job.id} className="p-4 bg-white border border-secondary-200/60 rounded-2xl flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-xl bg-secondary-100 flex items-center justify-center text-secondary-500 border border-secondary-200">
                      <FaCalendarCheck size={14} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-secondary-800">{job.customer}</p>
                      <p className="text-[10px] text-secondary-400 font-semibold mt-0.5">{job.service} • {job.vehicle}</p>
                    </div>
                  </div>
                  <div className="text-right text-[10px] text-secondary-400 font-bold">
                    {job.time}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Recent timeline actions (1/3 col) */}
        <div className="space-y-6 text-left">
          <Card title="Portal Timeline" subtitle="Recent log activities">
            <div className="space-y-4 relative pl-3 border-l-2 border-secondary-100">
              <div className="relative space-y-0.5 pb-2">
                <div className="absolute -left-[17px] top-1.5 h-2 w-2 rounded-full bg-emerald-500 ring-4 ring-white" />
                <p className="text-xs text-secondary-750 font-semibold">Repaired vehicle and settled invoice FMR-4889</p>
                <p className="text-[9px] text-secondary-400 font-bold uppercase">Today, 2:40 PM</p>
              </div>
              <div className="relative space-y-0.5 pb-2">
                <div className="absolute -left-[17px] top-1.5 h-2 w-2 rounded-full bg-primary-500 ring-4 ring-white" />
                <p className="text-xs text-secondary-750 font-semibold">Accepted battery jump call near Highway West</p>
                <p className="text-[9px] text-secondary-400 font-bold uppercase">Today, 11:15 AM</p>
              </div>
              <div className="relative space-y-0.5 pb-2">
                <div className="absolute -left-[17px] top-1.5 h-2 w-2 rounded-full bg-orange-500 ring-4 ring-white" />
                <p className="text-xs text-secondary-750 font-semibold">Updated certification documents to active</p>
                <p className="text-[9px] text-secondary-400 font-bold uppercase">Yesterday, 4:20 PM</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
