import React, { useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { FaTachometerAlt, FaCar, FaExclamationTriangle, FaHistory, FaUser, FaBell, FaBars, FaCog, FaSignOutAlt, FaSearch, FaComments, FaQuestionCircle, FaTruck, FaAward } from 'react-icons/fa';
import Sidebar from '../components/Sidebar';
import Breadcrumbs from '../components/Breadcrumbs';
import { CustomerProvider, useCustomer } from '../context/CustomerContext';
import GlobalSearch from '../components/shared/GlobalSearch';

const CustomerLayoutContent = () => {
  const navigate = useNavigate();
  const { profile, notifications, markAllAsRead, markAsRead, vehicles, history } = useCustomer();

  // Sidebar collapse states
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Dropdown & Modal states
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Menu items list
  const customerMenuItems = [
    { name: 'Dashboard', path: '/customer/dashboard', icon: FaTachometerAlt },
    { name: 'My Garage', path: '/customer/vehicles', icon: FaCar },
    { name: 'Fleet Manager', path: '/customer/fleet', icon: FaTruck },
    { name: 'Loyalty Portal', path: '/customer/loyalty', icon: FaAward },
    { name: 'Request Assistance', path: '/customer/request', icon: FaExclamationTriangle },
    { name: 'Support Chat', path: '/customer/chat', icon: FaComments },
    { name: 'Service History', path: '/customer/history', icon: FaHistory },
    { name: 'Inbox Alerts', path: '/customer/notifications', icon: FaBell },
    { name: 'Help Center', path: '/customer/help', icon: FaQuestionCircle },
    { name: 'Profile Settings', path: '/customer/profile', icon: FaUser },
    { name: 'Portal Settings', path: '/customer/settings', icon: FaCog }
  ];

  const unreadCount = notifications.filter(n => !n.read).length;
  const recentNotifications = notifications.slice(0, 3);

  // Mock database for Global Search
  const mockMechanics = [
    { name: 'Robert Miller', company: 'Miller Towing & Repairs', specialties: ['Towing', 'Engine Breakdown'], distance: '1.2 miles', eta: '12 mins' },
    { name: 'Jessica Davis', company: 'Apex Mobile Mechanics', specialties: ['Electric Vehicles', 'Battery Jump'], distance: '2.5 miles', eta: '18 mins' },
    { name: 'David Wilson', company: 'Wilson & Sons Garage', specialties: ['Heavy Towing', 'Diesel Engines'], distance: '0.8 miles', eta: '8 mins' },
    { name: 'Michael Smith', company: 'Direct roadside help', specialties: ['Fuel Delivery', 'Battery replacement'], distance: '3.1 miles', eta: '22 mins' }
  ];

  const searchDatasets = {
    vehicles,
    mechanics: mockMechanics,
    bookings: history,
    notifications
  };

  return (
    <div className="flex min-h-screen bg-secondary-100/50">
      {/* Sidebar Navigation */}
      <Sidebar
        menuItems={customerMenuItems}
        roleTitle="Customer Workspace"
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col min-h-screen min-w-0">
        {/* Top Header Navigation */}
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

            {/* Topbar Search Button (Triggers GlobalSearch Modal) */}
            <button
              onClick={() => setSearchOpen(true)}
              className="hidden md:flex items-center gap-3 max-w-xs w-full pl-3.5 pr-4 py-1.5 text-xs font-semibold rounded-xl bg-secondary-50 border border-secondary-200 hover:border-secondary-300 transition-colors text-secondary-400 focus:outline-none cursor-pointer"
            >
              <FaSearch size={11} className="text-secondary-400" />
              <span>Search vehicles, bookings...</span>
              <span className="ml-auto text-[9px] px-1.5 py-0.5 rounded bg-secondary-200 text-secondary-500 font-bold font-sans">ESC</span>
            </button>
          </div>

          {/* Header Right: Actions & User Info */}
          <div className="flex items-center gap-4 relative">
            {/* Mobile Search Icon */}
            <button
              onClick={() => setSearchOpen(true)}
              className="md:hidden p-2 rounded-xl text-secondary-500 hover:text-secondary-800 hover:bg-secondary-50 cursor-pointer"
            >
              <FaSearch size={16} />
            </button>

            {/* Notifications Bell Dropdown Icon */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotificationsOpen(!notificationsOpen);
                  setProfileDropdownOpen(false);
                }}
                className="relative p-2 rounded-xl text-secondary-500 hover:text-secondary-800 hover:bg-secondary-50 focus:outline-none cursor-pointer transition-colors"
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
                    <h4 className="font-display font-extrabold text-secondary-800 text-xs">Notifications</h4>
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
                            navigate('/customer/notifications');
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
                      to="/customer/notifications"
                      onClick={() => setNotificationsOpen(false)}
                      className="text-xs font-bold text-primary-500 hover:text-primary-600 hover:underline"
                    >
                      See all notifications
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Profile Dropdown Profile Pic */}
            <div className="relative">
              <button
                onClick={() => {
                  setProfileDropdownOpen(!profileDropdownOpen);
                  setNotificationsOpen(false);
                }}
                className="flex items-center gap-2 group focus:outline-none cursor-pointer"
              >
                <div className="h-9 w-9 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center font-display font-black text-sm border border-primary-200/50">
                  {profile.avatar}
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-sm font-black text-secondary-800 group-hover:text-primary-600 transition-colors leading-none">
                    {profile.name}
                  </p>
                  <p className="text-[9px] text-secondary-400 font-bold uppercase mt-1 tracking-wider">
                    {profile.membership}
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
                    to="/customer/profile"
                    onClick={() => setProfileDropdownOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-xs font-bold text-secondary-600 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all"
                  >
                    <FaUser size={12} className="text-secondary-400" />
                    <span>My Profile</span>
                  </Link>

                  <Link
                    to="/customer/settings"
                    onClick={() => setProfileDropdownOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-xs font-bold text-secondary-600 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all"
                  >
                    <FaCog size={12} className="text-secondary-400" />
                    <span>Portal Settings</span>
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

        {/* Dynamic Breadcrumbs Navigation Bar */}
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

const CustomerLayout = () => {
  return (
    <CustomerProvider>
      <CustomerLayoutContent />
    </CustomerProvider>
  );
};

export default CustomerLayout;
