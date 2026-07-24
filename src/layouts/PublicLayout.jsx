import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

/**
 * PublicLayout wraps all pages accessible to the general public.
 * It includes the sticky header navbar and standard footer.
 */
const PublicLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-secondary-50">
      {/* Navigation Header */}
      <Navbar />

      {/* Main Content viewport */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
};

export default PublicLayout;
