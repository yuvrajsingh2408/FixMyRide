import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaChartBar, FaBrain, FaCalendarAlt, FaDownload, FaMapMarkedAlt, FaPercent } from 'react-icons/fa';

const AiBusinessAnalytics = () => {
  const [analytics, setAnalytics] = useState({
    totalRevenue: 0,
    customerCount: 0,
    lifetimeValue: 0,
    repeatCustomerRate: 0,
    mechanicUtilization: '0%',
    monthlyGrowthRate: '0%',
    peakHours: [],
    cancellationReasons: [],
    revenueForecast: [],
    activeClusters: []
  });

  const [loading, setLoading] = useState(true);
  const [exportType, setExportType] = useState('booking');

  const fetchAnalytics = async () => {
    try {
      const res = await axios.get('/api/v1/analytics/predictive');
      setAnalytics(res.data.data);
    } catch (err) {
      console.error('Failed to load predictive analytics details', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const handleExportReport = (type) => {
    // Redirect browser to trigger file download stream directly
    window.open(`/api/v1/reports/export?type=${type}&format=csv`, '_blank');
  };

  if (loading) {
    return (
      <div className="text-center py-20 text-secondary-400 font-semibold flex items-center justify-center gap-2">
        <span className="w-6 h-6 border-2 border-orange-500 border-t-transparent rounded-full animate-spin"></span>
        <span>Assembling business AI forecasting charts...</span>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-secondary-800 tracking-tight flex items-center gap-3">
            <FaChartBar className="text-orange-500" />
            <span>AI Business Analytics & Reports</span>
          </h1>
          <p className="text-sm font-medium text-secondary-500 mt-1.5">
            Real-time operations tracking, growth indicators, mechanic dispatch trends, and data CSV downloads.
          </p>
        </div>

        {/* Dynamic Reports Downloader Card */}
        <div className="bg-white border border-secondary-200/60 p-4 rounded-xl flex items-center gap-3 w-full md:w-auto shadow-sm">
          <select value={exportType} onChange={e => setExportType(e.target.value)} className="bg-secondary-50 border border-secondary-200 text-xs font-bold px-3 py-2 rounded-lg focus:outline-none">
            <option value="booking">Bookings Report</option>
            <option value="revenue">Revenue Report</option>
            <option value="complaint">Complaints Report</option>
            <option value="mechanic">Mechanics Report</option>
            <option value="customer">Customers Report</option>
            <option value="ai">AI Diagnostics Report</option>
          </select>
          <button onClick={() => handleExportReport(exportType)} className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-lg flex items-center gap-2 transition-colors cursor-pointer shadow-xs">
            <FaDownload />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Analytics Summary Badges */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs">
          <p className="text-xs font-bold text-secondary-400 uppercase tracking-wider">Total Sales</p>
          <h3 className="text-3xl font-black text-secondary-800 mt-1">${analytics.totalRevenue.toLocaleString()}</h3>
          <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-lg mt-2 inline-block">
            +{analytics.monthlyGrowthRate} Growth Rate
          </span>
        </div>

        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs">
          <p className="text-xs font-bold text-secondary-400 uppercase tracking-wider">Active Customers</p>
          <h3 className="text-3xl font-black text-secondary-800 mt-1">{analytics.customerCount}</h3>
          <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-lg mt-2 inline-block">
            {analytics.repeatCustomerRate}% Repeat Rate
          </span>
        </div>

        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs">
          <p className="text-xs font-bold text-secondary-400 uppercase tracking-wider">Lifetime Value (LTV)</p>
          <h3 className="text-3xl font-black text-secondary-800 mt-1">${analytics.lifetimeValue}</h3>
          <span className="text-[10px] font-bold text-secondary-400 bg-secondary-100 px-2 py-0.5 rounded-lg mt-2 inline-block">
            Average Customer Worth
          </span>
        </div>

        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs">
          <p className="text-xs font-bold text-secondary-400 uppercase tracking-wider">Mechanic Utilization</p>
          <h3 className="text-3xl font-black text-secondary-800 mt-1">{analytics.mechanicUtilization}</h3>
          <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-lg mt-2 inline-block">
            Active Dispatched
          </span>
        </div>
      </div>

      {/* Forecasting Visualizations and Peak Hours Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Revenue Projection Card */}
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-black text-secondary-800 flex items-center gap-2">
                <FaBrain className="text-orange-500" />
                <span>AI Revenue & Growth Forecast (Next 6 Months)</span>
              </h3>
              <p className="text-xs text-secondary-400 mt-0.5">Calculated using compounding linear trend projection models</p>
            </div>
            <span className="text-[10px] font-bold text-orange-600 bg-orange-50 px-2.5 py-1 rounded-lg">AI Simulation</span>
          </div>

          <div className="space-y-4">
            {(analytics?.revenueForecast || []).map((f, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-secondary-600 font-bold">{f.month} (Forecast)</span>
                  <span className="text-secondary-800 font-black">${f.forecastedRevenue.toLocaleString()} Revenue / +{f.predictedCustomerRegistrations} Registrations</span>
                </div>
                <div className="w-full bg-secondary-100 rounded-full h-2">
                  <div className="bg-orange-500 h-2 rounded-full" style={{ width: `${Math.min(100, (f.forecastedRevenue / 5000) * 100)}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Peak Dispatch Timelines */}
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs lg:col-span-1 space-y-6">
          <div>
            <h3 className="text-lg font-black text-secondary-800 flex items-center gap-2">
              <FaCalendarAlt className="text-orange-500" />
              <span>Peak Assistance Hours</span>
            </h3>
            <p className="text-xs text-secondary-400 mt-0.5">Timeline distributions checking service spikes</p>
          </div>

          <div className="space-y-4">
            {(analytics?.peakHours || []).map((hourData, idx) => (
              <div key={idx} className="flex justify-between items-center border-b border-secondary-50 pb-3">
                <div>
                  <h4 className="text-xs font-bold text-secondary-800">{hourData.hour}</h4>
                  <p className="text-[10px] font-semibold text-secondary-400">Total Volume: {hourData.bookingsCount} orders</p>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${hourData.intensity === 'Critical' ? 'bg-red-50 text-red-600' : hourData.intensity === 'High' ? 'bg-orange-50 text-orange-600' : 'bg-emerald-50 text-emerald-600'}`}>
                  {hourData.intensity} Demand
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cancellation and Heatmaps Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Cancellation reasons */}
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs space-y-6">
          <div>
            <h3 className="text-lg font-black text-secondary-800">Assistance Request Cancellation Analysis</h3>
            <p className="text-xs text-secondary-400 mt-0.5">Auditing reasons why requests are cancelled</p>
          </div>

          <div className="space-y-4">
            {(analytics?.cancellationReasons || []).map((reason, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-secondary-600">{reason.reason}</span>
                  <span className="text-secondary-800 font-bold">{reason.count} orders</span>
                </div>
                <div className="w-full bg-secondary-100 rounded-full h-1.5">
                  <div className="bg-red-500 h-1.5 rounded-full" style={{ width: `${(reason.count / 50) * 100}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cluster Heatmap */}
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs space-y-6">
          <div>
            <h3 className="text-lg font-black text-secondary-800 flex items-center gap-2">
              <FaMapMarkedAlt className="text-orange-500" />
              <span>Assistance Location Density Heatmap</span>
            </h3>
            <p className="text-xs text-secondary-400 mt-0.5">High-frequency roadside breakdown coordinates zones</p>
          </div>

          <div className="space-y-4">
            {(analytics?.activeClusters || []).map((cluster, idx) => (
              <div key={idx} className="flex justify-between items-center border-b border-secondary-50 pb-3">
                <div>
                  <h4 className="text-xs font-bold text-secondary-800">{cluster.location}</h4>
                  <p className="text-[10px] font-semibold text-secondary-400">Coordinates: {cluster.lat}, {cluster.lng}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-secondary-700">{cluster.weight}% Density</span>
                  <div className="w-16 bg-secondary-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-orange-500 h-2 rounded-full" style={{ width: `${cluster.weight}%` }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AiBusinessAnalytics;
