import React from 'react';
import { useAdmin } from '../../context/AdminContext';
import Card from '../../components/Card';
import StatsCard from '../../components/StatsCard';
import { LineChartWidget, BarChartWidget, PieChartWidget } from '../../components/shared/DashboardCharts';
import { FaUsers, FaWrench, FaFolderOpen, FaCheckCircle, FaCoins, FaShieldAlt, FaExclamationTriangle } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { AdminLiveMap } from '../../components/map/AdminLiveMap';

const Dashboard = () => {
  const { users, mechanics, serviceRequests, complaints, profile } = useAdmin();

  // Compute metrics
  const totalUsers = users.length;
  const totalMechanics = mechanics.length;
  const activeCount = serviceRequests.filter((r) => r.status === 'Active' || r.status === 'Pending Assignment').length;
  const completedCount = serviceRequests.filter((r) => r.status === 'Completed').length;
  const totalRevenue = serviceRequests.filter((r) => r.status === 'Completed').reduce((sum, r) => sum + r.amount, 0);
  const pendingVerifications = mechanics.filter((m) => m.verificationStatus === 'Pending Verification').length;
  const openComplaints = complaints.filter((c) => c.status !== 'Resolved' && c.status !== 'Closed').length;

  return (
    <div className="space-y-6">
      {/* Welcome Message Card */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-3xl p-6 md:p-8 shadow-md relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff04_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none" />
        <div className="space-y-1.5 z-10 text-left">
          <h1 className="font-display font-black text-2xl md:text-3xl leading-tight">
            FixMyRide Administrative Console
          </h1>
          <p className="text-secondary-400 text-xs md:text-sm max-w-lg font-semibold leading-relaxed">
            Welcome back, {profile.name}. System health is <span className="font-bold text-emerald-400">99.98% operational</span>. There are <span className="font-bold text-white underline">{pendingVerifications} mechanic verifications</span> waiting.
          </p>
        </div>
      </div>

      {/* Aggregate Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatsCard title="Total Customers" value={totalUsers} icon={FaUsers} />
        <StatsCard title="Field Mechanics" value={totalMechanics} icon={FaWrench} />
        <StatsCard title="Active Requests" value={activeCount} icon={FaFolderOpen} />
        <StatsCard title="Completed Rescue" value={completedCount} icon={FaCheckCircle} />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatsCard title="Total Revenue" value={`$${totalRevenue.toFixed(2)}`} icon={FaCoins} />
        <StatsCard title="Pending Verifications" value={pendingVerifications} icon={FaWrench} />
        <StatsCard title="Active Complaints" value={openComplaints} icon={FaExclamationTriangle} />
        <StatsCard title="Platform Health" value="99.9%" icon={FaShieldAlt} />
      </div>

      {/* Admin Live Monitoring Map */}
      <div className="space-y-3">
        <h3 className="font-display font-black text-secondary-800 text-lg text-left">Live Monitoring Dispatch Map</h3>
        <AdminLiveMap />
      </div>

      {/* Charts Grid */}
      <div className="space-y-3">
        <h3 className="font-display font-black text-secondary-800 text-lg text-left">Platform Analytics Charts</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <LineChartWidget
            title="Daily Active Requests"
            data={[12, 19, 15, 25, 22, 34, 30]}
            labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']}
          />
          <BarChartWidget
            title="Revenue Distributions"
            data={[450, 780, 520, 310]}
            labels={['Towing', 'Battery', 'Tyre', 'Fuel']}
          />
          <PieChartWidget
            title="Users Geographical Share"
            data={[45, 30, 25]}
            labels={['Downtown', 'Northside', 'West End']}
            colors={['#f97316', '#3b82f6', '#10b981']}
          />
        </div>
      </div>

      {/* Split details row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Verification mechanics (2/3 col) */}
        <div className="lg:col-span-2 space-y-6 text-left">
          <Card title="Pending Verifications Queue" subtitle="Mechanic certification logs">
            {pendingVerifications === 0 ? (
              <p className="text-xs text-secondary-400 font-semibold py-4 text-center">No pending verifications checks.</p>
            ) : (
              <div className="space-y-3">
                {mechanics
                  .filter((m) => m.verificationStatus === 'Pending Verification')
                  .map((m) => (
                    <div key={m.id} className="p-4 bg-secondary-50 border border-secondary-200/50 rounded-2xl flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-bold text-secondary-800">{m.name}</p>
                        <p className="text-[10px] text-secondary-400 font-semibold mt-0.5">
                          {m.company} • {m.experience} experience
                        </p>
                      </div>
                      <Link to="/admin/mechanics" className="text-xs font-bold text-primary-500 hover:underline">
                        Review Documents
                      </Link>
                    </div>
                  ))}
              </div>
            )}
          </Card>
        </div>

        {/* Console action trails (1/3 col) */}
        <div className="space-y-6 text-left">
          <Card title="Security Action Logs" subtitle="Administrator audit trails">
            <div className="space-y-4 relative pl-3 border-l-2 border-secondary-100 font-semibold text-xs text-secondary-500">
              {(profile?.logs || []).map((log, idx) => (
                <div key={idx} className="relative space-y-0.5 pb-2">
                  <div className="absolute -left-[17px] top-1.5 h-2 w-2 rounded-full bg-slate-900 ring-4 ring-white" />
                  <p className="text-secondary-750 font-bold leading-snug">{log.action}</p>
                  <p className="text-[9px] text-secondary-400 uppercase font-sans mt-0.5">{log.time}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
