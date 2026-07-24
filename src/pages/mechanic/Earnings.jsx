import React, { useState } from 'react';
import { useMechanic } from '../../context/MechanicContext';
import Card from '../../components/Card';
import StatsCard from '../../components/StatsCard';
import GenericTable from '../../components/shared/GenericTable';
import { LineChartWidget, BarChartWidget } from '../../components/shared/DashboardCharts';
import StatusBadge from '../../components/StatusBadge';
import { FaCoins, FaClock, FaCheckCircle, FaChartLine } from 'react-icons/fa';

const Earnings = () => {
  const { earnings } = useMechanic();

  // Transactions pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const totalEarnings = earnings.transactions.reduce((sum, t) => sum + t.amount, 0);
  const totalPages = Math.ceil(earnings.transactions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTxns = earnings.transactions.slice(startIndex, startIndex + itemsPerPage);

  const columns = [
    {
      key: 'id',
      header: 'Transaction ID',
      render: (item) => <span className="text-secondary-800 font-bold">{item.id}</span>
    },
    {
      key: 'bookingId',
      header: 'Booking Ref',
      render: (item) => <span className="text-secondary-500 font-semibold">{item.bookingId}</span>
    },
    {
      key: 'date',
      header: 'Settlement Date',
      render: (item) => <span className="whitespace-nowrap">{item.date}</span>
    },
    {
      key: 'customer',
      header: 'Payer Account',
      render: (item) => <span className="font-bold text-secondary-800">{item.customer}</span>
    },
    {
      key: 'amount',
      header: 'Net Billed',
      render: (item) => <span className="text-secondary-800 font-black">${item.amount.toFixed(2)}</span>
    },
    {
      key: 'status',
      header: 'Payout Status',
      render: (item) => <StatusBadge status={item.status} />
    }
  ];

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col gap-1.5 text-left">
        <h1 className="font-display font-black text-secondary-800 text-3xl">My Earnings Ledger</h1>
        <p className="text-secondary-500 text-sm">Monitor your historical payouts, service revenue distributions, and settle sheets.</p>
      </div>

      {/* Aggregate cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatsCard title="Daily Earnings" value={`$${earnings.today.toFixed(2)}`} icon={FaCoins} />
        <StatsCard title="Weekly Summary" value={`$${(earnings.today + 380).toFixed(2)}`} icon={FaChartLine} />
        <StatsCard title="Monthly Aggregate" value={`$${earnings.month.toFixed(2)}`} icon={FaCheckCircle} />
        <StatsCard title="Pending Settlements" value={`$${earnings.pending.toFixed(2)}`} icon={FaClock} />
      </div>

      {/* Analytics graphics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <LineChartWidget
          title="Daily Payout Trends"
          data={[110, 150, 90, 235, 180, 280, 210]}
          labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']}
        />
        <BarChartWidget
          title="Revenues by Service Allocation"
          data={[180, 250, 110, 85]}
          labels={['Repair', 'Towing', 'Tyre Service', 'Jumpstart']}
        />
      </div>

      {/* Reusable Generic Table of Transactions */}
      <div className="space-y-3">
        <h3 className="font-display font-black text-secondary-800 text-lg text-left">Audit Log Transactions</h3>
        <GenericTable
          columns={columns}
          data={paginatedTxns}
          isLoading={false}
          emptyTitle="No Transaction Logs Found"
          emptyDescription="Payout audits will appear here once service tickets are resolved."
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(p) => setCurrentPage(p)}
        />
      </div>
    </div>
  );
};

export default Earnings;
