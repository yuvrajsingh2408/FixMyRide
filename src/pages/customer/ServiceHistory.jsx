import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useCustomer } from '../../context/CustomerContext';
import Card from '../../components/Card';
import StatusBadge from '../../components/StatusBadge';
import SearchBar from '../../components/SearchBar';
import FilterDropdown from '../../components/FilterDropdown';
import GenericTable from '../../components/shared/GenericTable';
import InvoiceModule from '../../components/shared/InvoiceModule';
import { FaStar } from 'react-icons/fa';

const ServiceHistory = () => {
  const { history, profile } = useCustomer();
  const [searchParams, setSearchParams] = useSearchParams();

  // Search & Filter state
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortField, setSortField] = useState('date'); // 'date' | 'amount'
  const [sortDirection, setSortDirection] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Selected item detail modal
  const [selectedTicket, setSelectedTicket] = useState(null);

  // Sync with topbar header search query param
  useEffect(() => {
    const query = searchParams.get('search');
    if (query) {
      setSearch(query);
      setCurrentPage(1);
      // Clear param after reading to keep it clean
      setSearchParams({});
    }
  }, [searchParams, setSearchParams]);

  // Options configurations
  const statusOptions = [
    { value: 'All', label: 'All Statuses' },
    { value: 'Completed', label: 'Completed' },
    { value: 'Cancelled', label: 'Cancelled' }
  ];

  const sortOptions = [
    { value: 'date', label: 'Order Date' },
    { value: 'amount', label: 'Billing Amount' }
  ];

  // Filtering logs
  const filteredHistory = history.filter((item) => {
    const matchesSearch =
      item.id.toLowerCase().includes(search.toLowerCase()) ||
      item.mechanic.toLowerCase().includes(search.toLowerCase()) ||
      item.serviceType.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = statusFilter === 'All' || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Sorting logs
  const sortedHistory = [...filteredHistory].sort((a, b) => {
    let aVal = a[sortField];
    let bVal = b[sortField];

    if (sortField === 'amount') {
      return sortDirection === 'desc' ? b.amount - a.amount : a.amount - b.amount;
    }
    
    if (sortField === 'date') {
      return sortDirection === 'desc' 
        ? new Date(b.date) - new Date(a.date) 
        : new Date(a.date) - new Date(b.date);
    }

    return 0;
  });

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
    setCurrentPage(1);
  };

  // Pagination slicing
  const totalPages = Math.ceil(sortedHistory.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedHistory = sortedHistory.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Generic table column setups
  const columns = [
    {
      key: 'id',
      header: 'Booking ID',
      sortable: true,
      render: (item) => <span className="text-secondary-800 font-bold">{item.id}</span>
    },
    {
      key: 'date',
      header: 'Date',
      sortable: true,
      render: (item) => <span className="whitespace-nowrap">{item.date}</span>
    },
    {
      key: 'vehicle',
      header: 'Vehicle',
      sortable: true
    },
    {
      key: 'serviceType',
      header: 'Service Type',
      sortable: true,
      render: (item) => <span className="font-bold text-secondary-700">{item.serviceType}</span>
    },
    {
      key: 'mechanic',
      header: 'Mechanic',
      sortable: true,
      render: (item) => <span className="truncate max-w-[150px]">{item.mechanic}</span>
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (item) => <StatusBadge status={item.status} />
    },
    {
      key: 'amount',
      header: 'Amount',
      sortable: true,
      render: (item) => <span className="text-secondary-800 font-bold">{item.amount > 0 ? `$${item.amount.toFixed(2)}` : 'Free'}</span>
    },
    {
      key: 'rating',
      header: 'Rating',
      sortable: true,
      render: (item) => item.rating > 0 ? (
        <div className="flex items-center gap-1 text-amber-500 font-bold">
          <FaStar size={10} className="shrink-0" />
          <span>{item.rating}</span>
        </div>
      ) : (
        <span className="text-secondary-400">-</span>
      )
    }
  ];

  // Map history details to invoice specifications
  const selectedInvoice = selectedTicket ? {
    bookingId: selectedTicket.id,
    date: selectedTicket.date,
    customerName: profile.name,
    customerEmail: profile.email,
    mechanicName: selectedTicket.mechanic,
    vehicleName: selectedTicket.vehicle,
    serviceType: selectedTicket.serviceType,
    baseFee: selectedTicket.amount > 0 ? Math.max(0, selectedTicket.amount - 20) : 0,
    partsFee: selectedTicket.amount > 0 ? 20 : 0,
    taxRate: 0.08,
    status: selectedTicket.status === 'Completed' ? 'Paid' : 'Void'
  } : null;

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col gap-1.5">
        <h1 className="font-display font-black text-secondary-800 text-3xl">Service History</h1>
        <p className="text-secondary-500 text-sm">Review your historical road emergency records, invoices, and ratings.</p>
      </div>

      {/* Search & Filter Toolbars */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white p-4 rounded-2xl border border-secondary-200/50 shadow-xs">
        <SearchBar
          value={search}
          onChange={(val) => {
            setSearch(val);
            setCurrentPage(1);
          }}
          placeholder="Search by ID, service, or responder..."
          className="max-w-md"
        />

        <div className="flex flex-wrap gap-3 items-center w-full md:w-auto">
          <FilterDropdown
            options={statusOptions}
            value={statusFilter}
            onChange={(val) => {
              setStatusFilter(val);
              setCurrentPage(1);
            }}
            label="Status"
          />

          <FilterDropdown
            options={sortOptions}
            value={sortField}
            onChange={(val) => {
              setSortField(val);
              setCurrentPage(1);
            }}
            label="Sort"
          />
        </div>
      </div>

      {/* Generic Table Wrapper */}
      <GenericTable
        columns={columns}
        data={paginatedHistory}
        isLoading={false}
        emptyTitle="No Assistance Logs Found"
        emptyDescription="We couldn't find any service history records matching your criteria."
        sortField={sortField}
        sortDirection={sortDirection}
        onSort={handleSort}
        onRowClick={(item) => setSelectedTicket(item)}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />

      {/* Shared Invoice Modal View overlay */}
      {selectedTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-secondary-900/60 backdrop-blur-xs" onClick={() => setSelectedTicket(null)} />
          <div className="relative z-10 w-full max-w-lg">
            {/* Close trigger overlay float */}
            <button
              onClick={() => setSelectedTicket(null)}
              className="absolute -top-3 -right-3 h-8 w-8 rounded-full bg-white border border-secondary-200 shadow flex items-center justify-center font-bold text-secondary-500 hover:text-secondary-800 focus:outline-none cursor-pointer z-20"
            >
              &times;
            </button>
            <InvoiceModule invoice={selectedInvoice} />
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceHistory;
