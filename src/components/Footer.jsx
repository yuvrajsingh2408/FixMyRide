import React from 'react';
import { Link } from 'react-router-dom';
import { FaCarCrash, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaTwitter, FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

/**
 * Premium Site Footer
 */
const Footer = () => {
  return (
    <footer className="bg-secondary-900 text-secondary-300 border-t border-secondary-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Info (Col span 2) */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2.5 font-display text-xl font-black text-white tracking-tight">
              <span className="p-2 bg-primary-500 text-white rounded-xl shadow-md shadow-primary-500/25">
                <FaCarCrash size={20} />
              </span>
              <span>
                Fix<span className="text-primary-500">My</span>Ride
              </span>
            </Link>
            <p className="text-sm text-secondary-400 max-w-sm leading-relaxed">
              On-demand roadside assistance and professional mechanic booking system. Dispatching safety and technical excellence directly to your location 24/7.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3.5 mt-2">
              <a href="#" className="h-9 w-9 rounded-xl bg-secondary-800 text-secondary-400 hover:text-white hover:bg-primary-500 hover:shadow-lg hover:shadow-primary-500/20 flex items-center justify-center transition-all duration-300">
                <FaTwitter size={15} />
              </a>
              <a href="#" className="h-9 w-9 rounded-xl bg-secondary-800 text-secondary-400 hover:text-white hover:bg-primary-500 hover:shadow-lg hover:shadow-primary-500/20 flex items-center justify-center transition-all duration-300">
                <FaFacebookF size={15} />
              </a>
              <a href="#" className="h-9 w-9 rounded-xl bg-secondary-800 text-secondary-400 hover:text-white hover:bg-primary-500 hover:shadow-lg hover:shadow-primary-500/20 flex items-center justify-center transition-all duration-300">
                <FaInstagram size={15} />
              </a>
              <a href="#" className="h-9 w-9 rounded-xl bg-secondary-800 text-secondary-400 hover:text-white hover:bg-primary-500 hover:shadow-lg hover:shadow-primary-500/20 flex items-center justify-center transition-all duration-300">
                <FaLinkedinIn size={15} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-display font-semibold text-sm tracking-wider uppercase mb-5">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors duration-200">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors duration-200">About Us</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors duration-200">FAQ & Help</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors duration-200">Contact Support</Link></li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-white font-display font-semibold text-sm tracking-wider uppercase mb-5">Services</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/services" className="hover:text-white transition-colors duration-200">Breakdown Repair</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors duration-200">Towing Services</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors duration-200">Flat Tyre Fix</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors duration-200">Battery Jumpstart</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors duration-200">Fuel & Lockout</Link></li>
            </ul>
          </div>

          {/* Emergency support badge */}
          <div>
            <h4 className="text-white font-display font-semibold text-sm tracking-wider uppercase mb-5">Emergency Hotlines</h4>
            <div className="bg-secondary-800/80 border border-secondary-700/50 rounded-2xl p-4 flex flex-col gap-3">
              <p className="text-xs text-secondary-400 leading-normal">
                Stranded or need immediate towing or rescue assistance? Click to call:
              </p>
              <a
                href="tel:1-800-555-0199"
                className="inline-flex items-center justify-center gap-2 py-2 px-3 bg-primary-500 hover:bg-primary-600 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-primary-500/10 cursor-pointer font-display"
              >
                <FaPhoneAlt size={12} />
                <span>1-800-FIX-RIDE</span>
              </a>
            </div>
          </div>
        </div>

        <hr className="border-secondary-800 my-10" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-secondary-500">
          <p>&copy; {new Date().getFullYear()} FixMyRide Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
