import React, { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import Card from '../../components/Card';
import SearchBar from '../../components/SearchBar';
import FilterDropdown from '../../components/FilterDropdown';
import GenericTable from '../../components/shared/GenericTable';
import StatusBadge from '../../components/StatusBadge';
import Button from '../../components/Button';
import { FaUserPlus, FaTimesCircle, FaCheckCircle, FaWrench, FaClock, FaDollarSign } from 'react-icons/fa';

const ServiceRequests = () => {
  const { serviceRequests, mechanics, assignMechanic, cancelRequest, resolveRequest } = useAdmin();

  // Search & Filter
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const [selectedReq, setSelectedReq] = useState(null);
  const [assignReqId, setAssignReqId] = useState(null);
  const [assignedMecName, setAssignedMecName] = useState('');

  const statusOptions = [
    { value: 'All', label: 'All Statuses' },
    { value: 'Active', label: 'Active' },
    { value: 'Pending Assignment', label: 'Pending Assignment' },
    { value: 'Completed', label: 'Completed' },
    { value: 'Cancelled', label: 'Cancelled' }
  ];

  // Filtering
  const filteredRequests = serviceRequests.filter((r) => {
    const matchesSearch =
      r.id.toLowerCase().includes(search.toLowerCase()) ||
      r.customer.toLowerCase().includes(search.toLowerCase()) ||
      (r.mechanic && r.mechanic.toLowerCase().includes(search.toLowerCase())) ||
      r.service.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = statusFilter === 'All' || r.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredRequests.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedRequests = filteredRequests.slice(startIndex, startIndex + itemsPerPage);

  const handleAssignSubmit = (e) => {
    e.preventDefault();
    if (!assignReqId || !assignedMecName) return;

    assignMechanic(assignReqId, assignedMecName);
    
    // Reset states
    setAssignReqId(null);
    setAssignedMecName('');
    setSelectedReq(null);
  };

  const columns = [
    {
      key: 'id',
      header: 'Booking ID',
      sortable: true,
      render: (item) => <span className="text-secondary-800 font-bold">{item.id}</span>
    },
    {
      key: 'customer',
      header: 'Customer Name',
      sortable: true,
      render: (item) => <span className="font-bold text-secondary-800">{item.customer}</span>
    },
    {
      key: 'mechanic',
      header: 'Assigned Specialist',
      sortable: true,
      render: (item) => item.mechanic ? (
        <span className="font-bold text-secondary-700">{item.mechanic}</span>
      ) : (
        <span className="text-amber-500 font-extrabold italic">Pending Assignment</span>
      )
    },
    {
      key: 'service',
      header: 'Assistance Type',
      sortable: true,
      render: (item) => <span className="font-bold text-secondary-800">{item.service}</span>
    },
    {
      key: 'eta',
      header: 'Arrival ETA',
      render: (item) => <span>{item.eta}</span>
    },
    {
      key: 'amount',
      header: 'Total Cost',
      render: (item) => <span className="text-secondary-800 font-bold">${item.amount.toFixed(2)}</span>
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (item) => <StatusBadge status={item.status} />
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (item) => (
        <div className="flex gap-1 justify-end">
          {item.status === 'Pending Assignment' && (
            <button
              onClick={() => {
                setAssignReqId(item.id);
                setAssignedMecName(mechanics[0]?.name || '');
              }}
              title="Assign mechanic"
              className="p-1.5 text-orange-555 hover:bg-orange-50 rounded-lg transition-all cursor-pointer"
            >
              <FaUserPlus size={13} />
            </button>
          )}
          {item.status === 'Active' && (
            <button
              onClick={() => resolveRequest(item.id)}
              title="Resolve rescue"
              className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all cursor-pointer"
            >
              <FaCheckCircle size={13} />
            </button>
          )}
          {(item.status === 'Active' || item.status === 'Pending Assignment') && (
            <button
              onClick={() => cancelRequest(item.id)}
              title="Cancel request"
              className="p-1.5 text-red-650 hover:bg-red-50 rounded-lg transition-all cursor-pointer"
            >
              <FaTimesCircle size={13} />
            </button>
          )}
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col gap-1.5 text-left">
        <h1 className="font-display font-black text-secondary-800 text-3xl">Live Service Requests</h1>
        <p className="text-secondary-500 text-sm">Monitor active roadside rescues, dispatch times, and manually coordinate assignments.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left">
        {/* Table List (2/3 col) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white p-4 rounded-2xl border border-secondary-200/50 shadow-xs">
            <SearchBar
              value={search}
              onChange={(val) => {
                setSearch(val);
                setCurrentPage(1);
              }}
              placeholder="Search by ID, client, or type..."
              className="max-w-md"
            />

            <FilterDropdown
              options={statusOptions}
              value={statusFilter}
              onChange={(val) => {
                setStatusFilter(val);
                setCurrentPage(1);
              }}
              label="Status"
            />
          </div>

          <GenericTable
            columns={columns}
            data={paginatedRequests}
            isLoading={false}
            emptyTitle="No Service Requests Found"
            emptyDescription="We couldn't find any active dispatches matching your filters."
            onRowClick={(item) => setSelectedReq(item)}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(p) => setCurrentPage(p)}
          />
        </div>

        {/* Action Panel details (1/3 col) */}
        <div className="space-y-6">
          <Card title="Dispatch Analytics" subtitle="Case management overlay">
            {selectedReq ? (
              <div className="space-y-5 text-xs text-secondary-500 font-semibold">
                <div className="space-y-1">
                  <p className="text-[10px] text-secondary-400 uppercase tracking-widest font-display">Target Client</p>
                  <p className="text-secondary-800 font-black">{selectedReq.customer}</p>
                </div>

                <div className="space-y-1 border-t border-secondary-50 pt-2.5">
                  <p className="text-[10px] text-secondary-400 uppercase tracking-widest font-display font-bold">Assigned Specialist</p>
                  <p className="text-secondary-800 font-bold">{selectedReq.mechanic || 'None (Pending)'}</p>
                </div>

                <div className="space-y-1 border-t border-secondary-50 pt-2.5">
                  <p className="text-[10px] text-secondary-400 uppercase tracking-widest font-display font-bold">Incident parameters</p>
                  <p className="text-secondary-800 mt-1">{selectedReq.service}</p>
                  <p className="text-[10px] text-secondary-400 mt-0.5">ETA: {selectedReq.eta} • Cost: ${selectedReq.amount.toFixed(2)}</p>
                </div>

                {selectedReq.status === 'Pending Assignment' && (
                  <Button
                    variant="primary"
                    className="w-full text-xs py-2"
                    onClick={() => {
                      setAssignReqId(selectedReq.id);
                      setAssignedMecName(mechanics[0]?.name || '');
                    }}
                    icon={FaUserPlus}
                  >
                    Assign Mechanic
                  </Button>
                )}
              </div>
            ) : (
              <p className="text-xs text-secondary-400 font-semibold py-8 text-center">
                Select a dispatch ticket row to manage case diagnostics and assign experts.
              </p>
            )}
          </Card>
        </div>
      </div>

      {/* Manual assignment dialog */}
      {assignReqId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-secondary-900/60 backdrop-blur-xs" onClick={() => setAssignReqId(null)} />
          <form onSubmit={handleAssignSubmit} className="relative bg-white rounded-3xl border border-secondary-200 shadow-2xl max-w-sm w-full p-6 space-y-4 z-10 text-left">
            <div className="flex justify-between items-start pb-2 border-b border-secondary-100">
              <h3 className="font-display font-black text-secondary-800 text-base">Assign Specialist</h3>
              <button type="button" onClick={() => setAssignReqId(null)} className="text-xl font-bold text-secondary-400 hover:text-secondary-650 cursor-pointer">
                &times;
              </button>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-secondary-700 tracking-wide font-display">Select Mechanic</label>
              <select
                value={assignedMecName}
                onChange={(e) => setAssignedMecName(e.target.value)}
                className="w-full rounded-xl py-2.5 px-4 bg-white border border-secondary-200 text-xs font-bold text-secondary-800 focus:outline-none focus-ring"
              >
                {mechanics
                  .filter((m) => m.verificationStatus === 'Verified')
                  .map((m) => (
                    <option key={m.id} value={m.name}>
                      {m.name} ({m.company})
                    </option>
                  ))}
              </select>
            </div>

            <div className="flex gap-2">
              <Button type="button" variant="outline" className="flex-1 text-xs py-2 bg-white" onClick={() => setAssignReqId(null)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" className="flex-1 text-xs py-2">
                Assign Dispatch
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default ServiceRequests;
