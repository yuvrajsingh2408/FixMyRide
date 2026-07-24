import React from 'react';
import Card from '../../components/Card';
import StatsCard from '../../components/StatsCard';
import { LineChartWidget, BarChartWidget, PieChartWidget } from '../../components/shared/DashboardCharts';
import { FaCoins, FaWrench, FaUsers, FaClock, FaRoute, FaArrowUp } from 'react-icons/fa';

const Analytics = () => {
  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col gap-1.5 text-left">
        <h1 className="font-display font-black text-secondary-800 text-3xl">Platform Analytics</h1>
        <p className="text-secondary-500 text-sm">Analyze system-wide diagnostic trends, revenue growth rates, and dispatch operational indexes.</p>
      </div>

      {/* Aggregate Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatsCard title="Gross Billings" value="$12,840" icon={FaCoins} />
        <StatsCard title="Rescue Calls" value="112" icon={FaWrench} />
        <StatsCard title="New Signups" value="+24%" icon={FaUsers} />
        <StatsCard title="Avg ETA" value="14.2 mins" icon={FaClock} />
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        {/* Revenue */}
        <LineChartWidget
          title="Revenue Growth Trends ($)"
          data={[1200, 1800, 1500, 2400, 2100, 3100, 2800]}
          labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']}
        />

        {/* Requests */}
        <BarChartWidget
          title="Daily Assistance callouts count"
          data={[14, 22, 18, 30, 25, 45, 38]}
          labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']}
        />

        {/* Peak hours requests line */}
        <LineChartWidget
          title="Hourly Dispatch Peak SLA"
          data={[5, 12, 28, 35, 20, 15, 8]}
          labels={['8 AM', '11 AM', '2 PM', '5 PM', '8 PM', '11 PM', '2 AM']}
        />

        {/* Popular service allocations */}
        <PieChartWidget
          title="Service allocation shares"
          data={[50, 20, 15, 15]}
          labels={['Towing', 'Battery Jump', 'Tyre Fix', 'Fuel Dispatch']}
          colors={['#3b82f6', '#10b981', '#f59e0b', '#f43f5e']}
        />
      </div>

      {/* Summary insights grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
        <Card title="Traffic Insights" subtitle="Peak hours spikes">
          <div className="space-y-3.5 text-xs text-secondary-500 font-semibold">
            <p className="leading-relaxed">Highest call density occurs between <span className="font-bold text-secondary-800">2:00 PM and 6:00 PM</span> daily, largely matching metro rush hours.</p>
            <div className="flex items-center gap-1.5 text-emerald-650 font-bold">
              <FaArrowUp /> <span>14% increase from last week</span>
            </div>
          </div>
        </Card>

        <Card title="Revenue Drivers" subtitle="Specialist towing billings">
          <div className="space-y-3.5 text-xs text-secondary-500 font-semibold">
            <p className="leading-relaxed"><span className="font-bold text-secondary-800">Towing dispatches</span> generate 50% of monthly billings. Flat tyre repair dispatches account for 15%.</p>
            <div className="flex items-center gap-1.5 text-emerald-650 font-bold">
              <FaCoins /> <span>Average ticket invoice size is $115.00</span>
            </div>
          </div>
        </Card>

        <Card title="Coverage Density" subtitle="City service index">
          <div className="space-y-3.5 text-xs text-secondary-500 font-semibold">
            <p className="leading-relaxed">Online responders are concentrated in <span className="font-bold text-secondary-800">Downtown (45%)</span> and West End (25%), while Highway routes show moderate ETA gaps.</p>
            <div className="flex items-center gap-1.5 text-primary-600 font-bold">
              <FaRoute /> <span>Average dispatcher ETA: 14 mins</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;
