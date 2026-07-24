import React, { useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { FaTachometerAlt, FaUsers, FaWrench, FaChartBar, FaBell, FaShieldAlt, FaBars, FaCog, FaSignOutAlt, FaSearch, FaComments, FaHistory, FaUser, FaLock, FaExclamationTriangle, FaFolderOpen, FaBrain, FaBuilding } from 'react-icons/fa';
import Sidebar from '../components/Sidebar';
import Breadcrumbs from '../components/Breadcrumbs';
import { AdminProvider, useAdmin } from '../context/AdminContext';
import GlobalSearch from '../components/shared/GlobalSearch';

const AdminLayoutContent = () => {
  const navigate = useNavigate();
  const { profile, notifications, markAllAsRead, markAsRead, users, mechanics, serviceRequests } = useAdmin();

  // Sidebar collapse states
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Dropdown states
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const adminMenuItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: FaTachometerAlt },
    { name: 'Manage Users', path: '/admin/users', icon: FaUsers },
    { name: 'Manage Mechanics', path: '/admin/mechanics', icon: FaWrench },
    { name: 'Service Requests', path: '/admin/requests', icon: FaFolderOpen },
    { name: 'Client Complaints', path: '/admin/complaints', icon: FaExclamationTriangle },
    { name: 'Platform Analytics', path: '/admin/analytics', icon: FaChartBar },
    { name: 'AI Business Analytics', path: '/admin/ai-analytics', icon: FaBrain },
    { name: 'Super Admin', path: '/admin/superadmin', icon: FaLock },
    { name: 'SaaS Tenants', path: '/admin/tenants', icon: FaBuilding },
    { name: 'AI Automation', path: '/admin/ai-automation', icon: FaBrain },
    { name: 'Developer & Security', path: '/admin/security-portal', icon: FaShieldAlt },
    { name: 'System Reports', path: '/admin/reports', icon: FaHistory },
    { name: 'Console Chat', path: '/admin/chat', icon: FaComments },
    { name: 'Inbox Alerts', path: '/admin/notifications', icon: FaBell },
    { name: 'Admin Profile', path: '/admin/profile', icon: FaUser },
    { name: 'Platform Settings', path: '/admin/settings', icon: FaCog }
  ];

  const unreadCount = notifications.filter(n => !n.read).length;
  const recentNotifications = notifications.slice(0, 3);

  // Build searchable database for Admin
  const searchDatasets = {
    vehicles: [],
    mechanics: mechanics.map((m) => ({
      name: m.name,
      company: m.company,
      specialties: [m.experience, m.verificationStatus]
    })),
    bookings: serviceRequests.map((b) => ({
      id: b.id,
      serviceType: b.service,
      vehicle: b.customer,
      status: b.status,
      date: 'Live'
    })),
    notifications
  };

  return (
    <div className="flex min-h-screen bg-secondary-100/50">
      {/* Sidebar Panel */}
      <Sidebar
        menuItems={adminMenuItems}
        roleTitle="Admin Console"
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col min-h-screen min-w-0">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-secondary-200/50 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30 shadow-xs">
          
          {/* Header Left: Hamburger & Search */}
          <div className="flex items-center gap-4 flex-1">
            {/* Hamburger for mobile */}
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 text-secondary-500 hover:text-secondary-800 hover:bg-secondary-50 rounded-xl cursor-pointer"
            >
              <FaBars size={18} />
            </button>

            <div className="flex items-center gap-2 text-secondary-800 font-display font-black text-sm">
              <FaShieldAlt className="text-orange-500 shrink-0 animate-pulse" size={16} />
              <span className="hidden sm:inline">Console Guard</span>
            </div>

            {/* Topbar Search (triggers GlobalSearch modal) */}
            <button
              onClick={() => setSearchOpen(true)}
              className="hidden md:flex items-center gap-3 max-w-xs w-full pl-3.5 pr-4 py-1.5 text-xs font-semibold rounded-xl bg-secondary-50 border border-secondary-200 hover:border-secondary-300 transition-colors text-secondary-400 focus:outline-none cursor-pointer"
            >
              <FaSearch size={11} className="text-secondary-400" />
              <span>Search users, dispatches...</span>
              <span className="ml-auto text-[9px] px-1.5 py-0.5 rounded bg-secondary-200 text-secondary-500 font-bold font-sans">ESC</span>
            </button>
          </div>

          {/* Header Right */}
          <div className="flex items-center gap-4 relative">
            {/* Mobile Search Icon */}
            <button
              onClick={() => setSearchOpen(true)}
              className="md:hidden p-2 rounded-xl text-secondary-500 hover:text-secondary-800 hover:bg-secondary-50 cursor-pointer"
            >
              <FaSearch size={16} />
            </button>

            {/* Alerts Inbox Bell */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotificationsOpen(!notificationsOpen);
                  setProfileDropdownOpen(false);
                }}
                className="relative p-2 rounded-xl text-secondary-500 hover:text-secondary-800 hover:bg-secondary-50 focus:outline-none cursor-pointer"
              >
                <FaBell size={18} />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 h-4 w-4 text-[9px] font-black text-white bg-red-500 rounded-full flex items-center justify-center ring-2 ring-white animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notification Popover Dropdown panel */}
              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-secondary-200 shadow-xl rounded-2xl p-4 space-y-3 z-50 animate-in fade-in slide-in-from-top-3 duration-200">
                  <div className="flex justify-between items-center pb-2 border-b border-secondary-100">
                    <h4 className="font-display font-extrabold text-secondary-800 text-xs">Inbox Alerts</h4>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllAsRead}
                        className="text-[10px] font-bold text-primary-500 hover:text-primary-600 cursor-pointer"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                  
                  {recentNotifications.length === 0 ? (
                    <p className="text-center text-xs text-secondary-400 py-3 font-semibold">No alerts found</p>
                  ) : (
                    <div className="divide-y divide-secondary-50 max-h-60 overflow-y-auto">
                      {recentNotifications.map((notif) => (
                        <div
                          key={notif.id}
                          onClick={() => {
                            markAsRead(notif.id);
                            setNotificationsOpen(false);
                            navigate('/admin/notifications');
                          }}
                          className={`py-2.5 text-left cursor-pointer hover:bg-secondary-50 transition-colors rounded-lg px-2 ${
                            notif.read ? 'opacity-70' : 'bg-primary-50/20'
                          }`}
                        >
                          <p className={`text-xs ${notif.read ? 'text-secondary-700 font-semibold' : 'text-secondary-800 font-bold'}`}>
                            {notif.title}
                          </p>
                          <p className="text-[10px] text-secondary-400 mt-0.5 line-clamp-2">{notif.message}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="pt-2 border-t border-secondary-100 text-center">
                    <Link
                      to="/admin/notifications"
                      onClick={() => setNotificationsOpen(false)}
                      className="text-xs font-bold text-primary-500 hover:text-primary-600 hover:underline"
                    >
                      See all notifications
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setProfileDropdownOpen(!profileDropdownOpen);
                  setNotificationsOpen(false);
                }}
                className="flex items-center gap-2 group focus:outline-none cursor-pointer"
              >
                <div className="h-9 w-9 rounded-xl bg-slate-900 text-orange-500 flex items-center justify-center font-display font-black text-sm border border-slate-800">
                  {profile.avatar}
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-sm font-black text-secondary-800 group-hover:text-primary-600 transition-colors leading-none">
                    {profile.name}
                  </p>
                  <p className="text-[9px] text-red-500 font-bold uppercase mt-1 tracking-wider">
                    {profile.role.split(' ')[0]}
                  </p>
                </div>
              </button>

              {/* Profile Dropdown Popover */}
              {profileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-secondary-200 shadow-xl rounded-2xl p-2 z-50 animate-in fade-in slide-in-from-top-3 duration-200">
                  <div className="px-3 py-2 border-b border-secondary-100 mb-1">
                    <p className="text-xs font-extrabold text-secondary-800 truncate">{profile.name}</p>
                    <p className="text-[10px] text-secondary-400 truncate mt-0.5">{profile.email}</p>
                  </div>
                  
                  <Link
                    to="/admin/profile"
                    onClick={() => setProfileDropdownOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-xs font-bold text-secondary-600 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all"
                  >
                    <FaUser size={12} className="text-secondary-400" />
                    <span>My Profile</span>
                  </Link>

                  <Link
                    to="/admin/settings"
                    onClick={() => setProfileDropdownOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-xs font-bold text-secondary-600 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all"
                  >
                    <FaCog size={12} className="text-secondary-400" />
                    <span>Console Settings</span>
                  </Link>

                  <div className="border-t border-secondary-100 my-1" />

                  <Link
                    to="/login"
                    onClick={() => setProfileDropdownOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-xs font-bold text-red-500 hover:bg-red-50 rounded-xl transition-all"
                  >
                    <FaSignOutAlt size={12} />
                    <span>Sign Out</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Breadcrumbs Navigation */}
        <div className="px-4 sm:px-8 py-3 bg-secondary-50 border-b border-secondary-100 flex items-center justify-between">
          <Breadcrumbs />
        </div>

        {/* View Content Workspace */}
        <main className="flex-grow p-4 sm:p-8 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Global Search Overlay Modal */}
      <GlobalSearch
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        datasets={searchDatasets}
      />
    </div>
  );
};

const AdminLayout = () => {
  return (
    <AdminProvider>
      <AdminLayoutContent />
    </AdminProvider>
  );
};

export default AdminLayout;
