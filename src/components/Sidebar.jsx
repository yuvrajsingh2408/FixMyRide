import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FaCarCrash, FaSignOutAlt, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

/**
 * Reusable Sidebar Navigation for Portals
 * Takes menu items and renders a structured navigation pane.
 */
const Sidebar = ({
  menuItems = [],
  roleTitle = 'Portal',
  collapsed = false,
  onToggle,
  mobileOpen = false,
  onCloseMobile
}) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <>
      {/* Mobile Backdrop overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-secondary-900/60 backdrop-blur-xs z-40 lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`
          bg-secondary-900 text-secondary-300 border-r border-secondary-800 flex flex-col h-screen sticky top-0 z-40 transition-all duration-300
          ${collapsed ? 'w-20' : 'w-64'}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          fixed lg:sticky inset-y-0 left-0
        `}
      >
        {/* Brand & Portal Type */}
        <div className={`p-6 border-b border-secondary-800 flex flex-col ${collapsed ? 'items-center gap-1' : 'gap-2'} relative`}>
          <Link to="/" className="flex items-center gap-2 font-display text-lg font-black text-white tracking-tight shrink-0">
            <span className="p-1.5 bg-primary-500 text-neutral-dark rounded-lg flex items-center justify-center shrink-0">
              <FaCarCrash size={16} />
            </span>
            {!collapsed && (
              <span>
                Fix<span className="text-primary-500">My</span>Ride
              </span>
            )}
          </Link>
          {!collapsed && (
            <span className="text-[9px] uppercase tracking-widest text-primary-400 font-bold font-display mt-0.5">
              {roleTitle}
            </span>
          )}

          {/* Desktop Collapse Arrow Button */}
          <button
            onClick={onToggle}
            className="hidden lg:flex absolute -right-3 top-7 h-6 w-6 rounded-full border border-secondary-700 bg-secondary-800 text-secondary-400 hover:text-white items-center justify-center cursor-pointer transition-all hover:scale-105 shadow-md"
          >
            {collapsed ? <FaChevronRight size={10} /> : <FaChevronLeft size={10} />}
          </button>
        </div>

        {/* Nav Menu Items */}
        <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onCloseMobile}
                title={collapsed ? item.name : ''}
                className={({ isActive }) =>
                  `flex items-center gap-3.5 px-4 py-3 text-sm font-semibold rounded-xl transition-all ${
                    isActive
                      ? 'bg-primary-500 text-neutral-dark shadow-md shadow-primary-500/10 font-bold'
                      : 'hover:bg-secondary-800 hover:text-white text-secondary-400 font-medium'
                  } ${collapsed ? 'justify-center px-0' : ''}`
                }
              >
                {Icon && <Icon size={18} className="shrink-0" />}
                {!collapsed && <span>{item.name}</span>}
              </NavLink>
            );
          })}
        </nav>

        {/* Portal Footer Action */}
        <div className="p-4 border-t border-secondary-800">
          <button
            onClick={handleLogout}
            title={collapsed ? 'Sign Out' : ''}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-red-400 hover:text-red-300 hover:bg-red-950/20 rounded-xl transition-all cursor-pointer ${
              collapsed ? 'justify-center px-0' : ''
            }`}
          >
            <FaSignOutAlt size={18} className="shrink-0" />
            {!collapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
