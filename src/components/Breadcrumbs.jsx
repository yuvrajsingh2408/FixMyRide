import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { FaChevronRight, FaHome } from 'react-icons/fa';

/**
 * Reusable Breadcrumbs Navigation
 */
const Breadcrumbs = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  // Friendly name map for paths
  const routeNameMap = {
    customer: 'Portal',
    dashboard: 'Overview',
    vehicles: 'My Vehicles',
    add: 'Add Vehicle',
    edit: 'Edit Vehicle',
    request: 'Request Assistance',
    mechanics: 'Nearby Mechanics',
    'booking-summary': 'Booking Summary',
    tracking: 'Live Tracking',
    history: 'Service History',
    notifications: 'Notifications',
    profile: 'Profile',
    settings: 'Settings'
  };

  return (
    <nav className="flex items-center gap-1.5 text-xs font-semibold text-secondary-400 font-display">
      <Link
        to="/customer/dashboard"
        className="flex items-center gap-1 hover:text-primary-600 transition-colors"
      >
        <FaHome size={12} className="-translate-y-[1px]" />
        <span>FixMyRide</span>
      </Link>

      {pathnames.map((value, index) => {
        const to = `/${pathnames.slice(0, index + 1).join('/')}`;
        const isLast = index === pathnames.length - 1;
        const displayName = routeNameMap[value] || value.charAt(0).toUpperCase() + value.slice(1);

        // Don't show 'customer' in the path since it's the root portal namespace
        if (value === 'customer') return null;

        return (
          <React.Fragment key={to}>
            <FaChevronRight size={8} className="text-secondary-300" />
            {isLast ? (
              <span className="text-secondary-600 truncate">{displayName}</span>
            ) : (
              <Link to={to} className="hover:text-primary-600 transition-colors truncate">
                {displayName}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export default Breadcrumbs;
