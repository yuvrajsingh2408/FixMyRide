import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCarCrash, FaArrowLeft } from 'react-icons/fa';

/**
 * Split-Screen Layout for Authentication Pages
 */
const AuthLayout = () => {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-secondary-50 font-sans">
      
      {/* 1. LEFT SIDE PANEL: Branding & Graphic (lg: col-span-5) */}
      <div className="hidden lg:flex lg:col-span-5 bg-secondary-900 text-white flex-col justify-between p-10 relative overflow-hidden">
        {/* Decorative background radial glows */}
        <div className="absolute top-0 left-0 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl filter -z-10" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary-600/10 rounded-full blur-3xl filter -z-10" />

        {/* Back Link to Public Site */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-secondary-400 hover:text-white transition-colors self-start cursor-pointer"
        >
          <FaArrowLeft size={10} />
          <span>Back to homepage</span>
        </Link>

        {/* Brand details and tagline */}
        <div className="flex flex-col gap-8 max-w-sm my-auto">
          <Link to="/" className="flex items-center gap-3 font-display text-2xl font-black text-white tracking-tight">
            <span className="p-2.5 bg-primary-500 text-white rounded-2xl shadow-md shadow-primary-500/25">
              <FaCarCrash size={24} />
            </span>
            <span>
              Fix<span className="text-primary-500">My</span>Ride
            </span>
          </Link>
          
          <div className="space-y-3">
            <h1 className="font-display font-black text-3xl leading-tight tracking-tight">
              24/7 Roadside Assistance You Can Trust.
            </h1>
            <p className="text-xs sm:text-sm text-secondary-400 leading-relaxed">
              Join thousands of drivers and certified mechanics using our geographical dispatch network to request on-demand towing, battery jumpstarts, and mobile repairs in minutes.
            </p>
          </div>
        </div>

        {/* Custom graphic outline */}
        <div className="border-t border-secondary-800 pt-6">
          <p className="text-[10px] text-secondary-550 font-semibold uppercase tracking-wider">
            FixMyRide Dispatch System v1.0.0
          </p>
        </div>
      </div>

      {/* 2. RIGHT SIDE PANEL: Content Viewport (lg: col-span-7) */}
      <div className="col-span-1 lg:col-span-7 flex flex-col justify-center items-center p-6 sm:p-12 md:p-16 relative">
        {/* Back link visible on small devices */}
        <Link
          to="/"
          className="lg:hidden absolute top-6 left-6 inline-flex items-center gap-2 text-xs font-semibold text-secondary-500 hover:text-secondary-800 cursor-pointer"
        >
          <FaArrowLeft size={10} />
          <span>Home</span>
        </Link>

        {/* Animation Wrapper for Pages */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md flex flex-col items-center justify-center"
        >
          <Outlet />
        </motion.div>
      </div>

    </div>
  );
};

export default AuthLayout;
