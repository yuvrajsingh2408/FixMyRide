import React, { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import Card from '../../components/Card';
import SearchBar from '../../components/SearchBar';
import FilterDropdown from '../../components/FilterDropdown';
import GenericTable from '../../components/shared/GenericTable';
import StatusBadge from '../../components/StatusBadge';
import Button from '../../components/Button';
import { FaCheckCircle, FaTimesCircle, FaUserSlash, FaLockOpen, FaFilePdf, FaStar, FaShieldAlt } from 'react-icons/fa';

const Mechanics = () => {
  const { mechanics, verifyMechanic, rejectMechanic, suspendMechanic } = useAdmin();

  // Search & Filter
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const [selectedMechanic, setSelectedMechanic] = useState(null);

  const statusOptions = [
    { value: 'All', label: 'All Statuses' },
    { value: 'Verified', label: 'Verified' },
    { value: 'Pending Verification', label: 'Pending' },
    { value: 'Suspended', label: 'Suspended' }
  ];

  // Filtering
  const filteredMechanics = mechanics.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.company.toLowerCase().includes(search.toLowerCase()) ||
      m.id.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = statusFilter === 'All' || m.verificationStatus === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredMechanics.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedMechanics = filteredMechanics.slice(startIndex, startIndex + itemsPerPage);

  const handleDocumentClick = (fileName) => {
    alert(`DOCUMENT PREVIEWER: Loading verification file "${fileName}". ASE certification details confirmed authentic.`);
  };

  const columns = [
    {
      key: 'id',
      header: 'Specialist ID',
      render: (item) => <span className="text-secondary-800 font-bold">{item.id}</span>
    },
    {
      key: 'name',
      header: 'Specialist Name',
      render: (item) => (
        <div>
          <p className="font-bold text-secondary-800">{item.name}</p>
          <p className="text-[10px] text-secondary-400 mt-0.5">{item.company}</p>
        </div>
      )
    },
    {
      key: 'experience',
      header: 'Experience'
    },
    {
      key: 'rating',
      header: 'Avg Rating',
      render: (item) => (
        <div className="flex items-center gap-1 text-amber-500 font-bold">
          <FaStar size={10} className="shrink-0" />
          <span>{item.rating.toFixed(1)}</span>
        </div>
      )
    },
    {
      key: 'jobsCount',
      header: 'Rescues Done',
      render: (item) => <span className="font-bold text-secondary-800">{item.jobsCount} Jobs</span>
    },
    {
      key: 'earnings',
      header: 'Revenues',
      render: (item) => <span className="text-secondary-800 font-bold">${item.earnings.toFixed(2)}</span>
    },
    {
      key: 'verificationStatus',
      header: 'Verification',
      render: (item) => <StatusBadge status={item.verificationStatus} />
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (item) => (
        <div className="flex gap-1.5 justify-end">
          {item.verificationStatus === 'Pending Verification' && (
            <>
              <button
                onClick={() => verifyMechanic(item.id)}
                title="Approve Specialist"
                className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all cursor-pointer"
              >
                <FaCheckCircle size={13} />
              </button>
              <button
                onClick={() => rejectMechanic(item.id)}
                title="Reject Specialist"
                className="p-1.5 text-red-650 hover:bg-red-50 rounded-lg transition-all cursor-pointer"
              >
                <FaTimesCircle size={13} />
              </button>
            </>
          )}
          {item.verificationStatus !== 'Pending Verification' && (
            <button
              onClick={() => suspendMechanic(item.id)}
              title={item.verificationStatus === 'Verified' ? 'Suspend mechanic' : 'Activate mechanic'}
              className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                item.verificationStatus === 'Verified' ? 'text-secondary-400 hover:text-amber-500 hover:bg-secondary-50' : 'text-amber-500 hover:text-emerald-555 hover:bg-secondary-50'
              }`}
            >
              {item.verificationStatus === 'Verified' ? <FaUserSlash size={12} /> : <FaLockOpen size={12} />}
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
        <h1 className="font-display font-black text-secondary-800 text-3xl">Mechanic Specialist Accounts</h1>
        <p className="text-secondary-500 text-sm">Review certified responder profiles, uploaded safety documents, and platform verification checks.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left">
        {/* Table list (2/3 col) */}
        <div className="lg:col-span-2 space-y-4">
          
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white p-4 rounded-2xl border border-secondary-200/50 shadow-xs">
            <SearchBar
              value={search}
              onChange={(val) => {
                setSearch(val);
                setCurrentPage(1);
              }}
              placeholder="Search by ID, name, or garage..."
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
            data={paginatedMechanics}
            isLoading={false}
            emptyTitle="No Mechanics Found"
            emptyDescription="We couldn't find any specialist accounts matching your query."
            onRowClick={(item) => setSelectedMechanic(item)}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(p) => setCurrentPage(p)}
          />
        </div>

        {/* Verification panel details (1/3 col) */}
        <div className="space-y-6">
          <Card title="License Verification" subtitle="Examine documents and credentials">
            {selectedMechanic ? (
              <div className="space-y-5 text-xs text-secondary-500 font-semibold">
                <div className="space-y-1">
                  <p className="text-[10px] text-secondary-400 uppercase tracking-widest font-display">Specialist Name</p>
                  <p className="text-secondary-800 font-black">{selectedMechanic.name}</p>
                  <p className="text-[10px] text-secondary-400 font-semibold">{selectedMechanic.email}</p>
                </div>

                <div className="space-y-1 border-t border-secondary-50 pt-2.5">
                  <p className="text-[10px] text-secondary-400 uppercase tracking-widest font-display font-bold">Uploaded Documents</p>
                  <div className="space-y-1.5 pt-1">
                    {(selectedMechanic?.documents || []).map((doc) => (
                      <button
                        key={doc}
                        type="button"
                        onClick={() => handleDocumentClick(doc)}
                        className="w-full p-2.5 bg-secondary-50 hover:bg-secondary-100/70 border border-secondary-200 rounded-xl flex items-center gap-2 cursor-pointer text-left transition-colors font-bold text-secondary-700"
                      >
                        <FaFilePdf className="text-red-500 shrink-0" size={14} />
                        <span className="truncate flex-1 text-[10px]">{doc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {selectedMechanic.verificationStatus === 'Pending Verification' && (
                  <div className="pt-2 flex gap-2">
                    <Button
                      variant="primary"
                      className="flex-1 text-xs py-2"
                      onClick={() => {
                        verifyMechanic(selectedMechanic.id);
                        setSelectedMechanic(null);
                      }}
                      icon={FaCheckCircle}
                    >
                      Verify
                    </Button>
                    <Button
                      variant="danger"
                      className="flex-1 text-xs py-2"
                      onClick={() => {
                        rejectMechanic(selectedMechanic.id);
                        setSelectedMechanic(null);
                      }}
                      icon={FaTimesCircle}
                    >
                      Reject
                    </Button>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-xs text-secondary-400 font-semibold py-8 text-center">
                Select a mechanic record row to view credentials verification parameters.
              </p>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Mechanics;
