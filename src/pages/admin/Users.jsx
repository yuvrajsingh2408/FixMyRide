import React, { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import Card from '../../components/Card';
import SearchBar from '../../components/SearchBar';
import FilterDropdown from '../../components/FilterDropdown';
import GenericTable from '../../components/shared/GenericTable';
import StatusBadge from '../../components/StatusBadge';
import InputField from '../../components/InputField';
import Button from '../../components/Button';
import ConfirmationModal from '../../components/ConfirmationModal';
import { FaUserSlash, FaTrashAlt, FaEdit, FaEye, FaLockOpen } from 'react-icons/fa';

const Users = () => {
  const { users, suspendUser, deleteUser, editUser } = useAdmin();

  // Search & Filters
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Modal triggers
  const [selectedUser, setSelectedUser] = useState(null);
  const [editUserObj, setEditUserObj] = useState(null);
  const [deleteUserId, setDeleteUserId] = useState(null);

  // Status configuration
  const statusOptions = [
    { value: 'All', label: 'All Statuses' },
    { value: 'Active', label: 'Active' },
    { value: 'Suspended', label: 'Suspended' }
  ];

  // Filters
  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.id.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = statusFilter === 'All' || u.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + itemsPerPage);

  // Columns definition
  const columns = [
    {
      key: 'id',
      header: 'User ID',
      render: (item) => <span className="text-secondary-800 font-bold">{item.id}</span>
    },
    {
      key: 'name',
      header: 'Name',
      render: (item) => <span className="font-bold text-secondary-800">{item.name}</span>
    },
    {
      key: 'email',
      header: 'Email',
      render: (item) => <span>{item.email}</span>
    },
    {
      key: 'mobile',
      header: 'Phone Number'
    },
    {
      key: 'vehiclesCount',
      header: 'Vehicles',
      render: (item) => <span className="font-bold text-secondary-800">{item.vehiclesCount} Cars</span>
    },
    {
      key: 'totalRequests',
      header: 'Rescue Calls',
      render: (item) => <span className="font-bold text-secondary-800">{item.totalRequests} Tickets</span>
    },
    {
      key: 'status',
      header: 'Status',
      render: (item) => <StatusBadge status={item.status} />
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (item) => (
        <div className="flex gap-1.5 justify-end">
          <button
            onClick={() => setSelectedUser(item)}
            title="View details"
            className="p-1.5 text-secondary-400 hover:text-primary-500 hover:bg-secondary-50 rounded-lg transition-all cursor-pointer"
          >
            <FaEye size={12} />
          </button>
          <button
            onClick={() => setEditUserObj({ ...item })}
            title="Edit details"
            className="p-1.5 text-secondary-400 hover:text-emerald-500 hover:bg-secondary-50 rounded-lg transition-all cursor-pointer"
          >
            <FaEdit size={12} />
          </button>
          <button
            onClick={() => suspendUser(item.id)}
            title={item.status === 'Active' ? 'Suspend client' : 'Activate client'}
            className={`p-1.5 rounded-lg transition-all cursor-pointer ${
              item.status === 'Active' ? 'text-secondary-400 hover:text-amber-500 hover:bg-secondary-50' : 'text-amber-500 hover:text-emerald-500 hover:bg-secondary-50'
            }`}
          >
            {item.status === 'Active' ? <FaUserSlash size={12} /> : <FaLockOpen size={12} />}
          </button>
          <button
            onClick={() => setDeleteUserId(item.id)}
            title="Delete user"
            className="p-1.5 text-secondary-400 hover:text-red-500 hover:bg-secondary-50 rounded-lg transition-all cursor-pointer"
          >
            <FaTrashAlt size={12} />
          </button>
        </div>
      )
    }
  ];

  const handleEditSave = (e) => {
    e.preventDefault();
    if (!editUserObj) return;

    editUser(editUserObj.id, {
      name: editUserObj.name,
      email: editUserObj.email,
      mobile: editUserObj.mobile
    });
    setEditUserObj(null);
  };

  const handleConfirmDelete = () => {
    if (!deleteUserId) return;
    deleteUser(deleteUserId);
    setDeleteUserId(null);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col gap-1.5 text-left">
        <h1 className="font-display font-black text-secondary-800 text-3xl">User Accounts Desk</h1>
        <p className="text-secondary-500 text-sm">Monitor registered client credentials, garage asset counts, and platform flags.</p>
      </div>

      {/* Toolbar filters */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white p-4 rounded-2xl border border-secondary-200/50 shadow-xs">
        <SearchBar
          value={search}
          onChange={(val) => {
            setSearch(val);
            setCurrentPage(1);
          }}
          placeholder="Search by ID, name, or email..."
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

      {/* Table */}
      <GenericTable
        columns={columns}
        data={paginatedUsers}
        isLoading={false}
        emptyTitle="No Customers Found"
        emptyDescription="We couldn't find any registered accounts matching your parameters."
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={(p) => setCurrentPage(p)}
      />

      {/* View User Modal Details */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-secondary-900/60 backdrop-blur-xs" onClick={() => setSelectedUser(null)} />
          <div className="relative bg-white rounded-3xl border border-secondary-200 shadow-2xl max-w-sm w-full p-6 space-y-4 z-10 text-left">
            <div className="flex justify-between items-start pb-2 border-b border-secondary-100">
              <div>
                <span className="text-[9px] font-black uppercase bg-primary-100 text-primary-750 px-2 py-0.5 rounded font-display">
                  Profile Details
                </span>
                <h3 className="font-display font-black text-secondary-800 text-base mt-1.5">{selectedUser.name}</h3>
              </div>
              <button onClick={() => setSelectedUser(null)} className="text-xl font-bold text-secondary-400 hover:text-secondary-650 cursor-pointer">
                &times;
              </button>
            </div>
            
            <div className="space-y-3.5 text-xs text-secondary-500 font-semibold">
              <div>
                <p className="text-[10px] text-secondary-400 uppercase tracking-widest font-display">User ID</p>
                <p className="text-secondary-800 font-bold mt-0.5">{selectedUser.id}</p>
              </div>
              <div>
                <p className="text-[10px] text-secondary-400 uppercase tracking-widest font-display">Email Address</p>
                <p className="text-secondary-800 font-bold mt-0.5">{selectedUser.email}</p>
              </div>
              <div>
                <p className="text-[10px] text-secondary-400 uppercase tracking-widest font-display">Mobile Phone</p>
                <p className="text-secondary-800 font-bold mt-0.5">{selectedUser.mobile}</p>
              </div>
              <div>
                <p className="text-[10px] text-secondary-400 uppercase tracking-widest font-display">Roster Metrics</p>
                <p className="text-secondary-800 font-bold mt-0.5">{selectedUser.vehiclesCount} cars registered, {selectedUser.totalRequests} rescue dispatches logged.</p>
              </div>
            </div>

            <Button variant="outline" className="w-full text-xs py-2 bg-white" onClick={() => setSelectedUser(null)}>
              Close Panel
            </Button>
          </div>
        </div>
      )}

      {/* Edit User Modal Form */}
      {editUserObj && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-secondary-900/60 backdrop-blur-xs" onClick={() => setEditUserObj(null)} />
          <form onSubmit={handleEditSave} className="relative bg-white rounded-3xl border border-secondary-200 shadow-2xl max-w-sm w-full p-6 space-y-4 z-10 text-left">
            <div className="flex justify-between items-start pb-2 border-b border-secondary-100">
              <h3 className="font-display font-black text-secondary-800 text-base">Edit Client profile</h3>
              <button type="button" onClick={() => setEditUserObj(null)} className="text-xl font-bold text-secondary-400 hover:text-secondary-650 cursor-pointer">
                &times;
              </button>
            </div>

            <InputField
              label="Full Name"
              id="edit-u-name"
              value={editUserObj.name}
              onChange={(e) => setEditUserObj({ ...editUserObj, name: e.target.value })}
              required
            />
            <InputField
              label="Email Address"
              id="edit-u-email"
              type="email"
              value={editUserObj.email}
              onChange={(e) => setEditUserObj({ ...editUserObj, email: e.target.value })}
              required
            />
            <InputField
              label="Phone Number"
              id="edit-u-mobile"
              value={editUserObj.mobile}
              onChange={(e) => setEditUserObj({ ...editUserObj, mobile: e.target.value })}
              required
            />

            <div className="flex gap-2">
              <Button type="button" variant="outline" className="flex-1 text-xs py-2 bg-white" onClick={() => setEditUserObj(null)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" className="flex-1 text-xs py-2">
                Save Changes
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Delete User Confirmation */}
      <ConfirmationModal
        isOpen={deleteUserId !== null}
        onClose={() => setDeleteUserId(null)}
        onConfirm={handleConfirmDelete}
        title="Permanently Delete Customer Account?"
        message="This action deletes user profiles, garages, and dispatches. FixMyRide cannot restore deleted accounts."
        confirmText="Confirm Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
};

export default Users;
