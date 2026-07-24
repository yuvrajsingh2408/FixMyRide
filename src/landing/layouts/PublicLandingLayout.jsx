import React, { useState, useEffect } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  FaWrench, FaSun, FaMoon, FaBars, FaTimes, 
  FaWhatsapp, FaPaperPlane 
} from 'react-icons/fa';

const PublicLandingLayout = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    // Check initial dark mode state
    if (document.documentElement.classList.contains('dark')) {
      setDarkMode(true);
    }
  }, []);

  const toggleDarkMode = () => {
    if (darkMode) {
      document.documentElement.classList.remove('dark');
      setDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      setDarkMode(true);
    }
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    try {
      await axios.post('/api/v1/public/lead', {
        type: 'Newsletter',
        email: newsletterEmail
      });
      setSubscribed(true);
      setNewsletterEmail('');
    } catch (err) {
      console.error('Newsletter error:', err);
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Features', path: '/features' },
    { name: 'Services', path: '/services' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'How It Works', path: '/how-it-works' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 flex flex-col font-sans transition-colors duration-300">
      
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-tr from-orange-500 to-rose-500 text-white rounded-xl shadow-md shadow-orange-500/20">
              <FaWrench size={18} className="animate-pulse" />
            </div>
            <span className="text-lg font-black bg-gradient-to-r from-orange-500 to-rose-500 bg-clip-text text-transparent tracking-tight">
              FixMyRide
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600 dark:text-slate-300">
            {navLinks.map((link, idx) => (
              <Link key={idx} to={link.path} className="hover:text-orange-500 dark:hover:text-orange-400 transition-colors">
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Header Action Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <button onClick={toggleDarkMode} className="p-2 text-slate-500 hover:text-orange-500 dark:text-slate-400 dark:hover:text-orange-400 transition-colors" aria-label="Toggle Dark Mode">
              {darkMode ? <FaSun size={18} /> : <FaMoon size={18} />}
            </button>
            <Link to="/login" className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-orange-500 transition-colors">
              Login
            </Link>
            <Link to="/signup" className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-xs font-black rounded-xl shadow-sm transition-all hover:scale-105">
              Get Started
            </Link>
          </div>

          {/* Mobile Hamburguer drawer */}
          <div className="flex items-center gap-2 lg:hidden">
            <button onClick={toggleDarkMode} className="p-2 text-slate-500 dark:text-slate-400" aria-label="Toggle Theme">
              {darkMode ? <FaSun size={16} /> : <FaMoon size={16} />}
            </button>
            <button onClick={() => setDrawerOpen(true)} className="p-2 text-slate-600 dark:text-slate-300" aria-label="Open Navigation">
              <FaBars size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-xs flex justify-end">
          <div className="w-64 bg-white dark:bg-slate-900 h-full p-6 flex flex-col justify-between shadow-2xl transition-all">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-sm font-black text-orange-500">Navigation Menu</span>
                <button onClick={() => setDrawerOpen(false)} className="p-1.5 text-slate-400">
                  <FaTimes size={18} />
                </button>
              </div>
              <nav className="flex flex-col gap-4 text-sm font-bold text-slate-600 dark:text-slate-300">
                {navLinks.map((link, idx) => (
                  <Link key={idx} to={link.path} onClick={() => setDrawerOpen(false)} className="hover:text-orange-500 transition-colors">
                    {link.name}
                  </Link>
                ))}
              </nav>
            </div>
            <div className="space-y-3">
              <Link to="/login" onClick={() => setDrawerOpen(false)} className="w-full py-2 border border-slate-200 dark:border-slate-800 text-center font-bold text-sm block rounded-xl">
                Login
              </Link>
              <Link to="/signup" onClick={() => setDrawerOpen(false)} className="w-full py-2 bg-orange-500 hover:bg-orange-600 text-white text-center font-black text-sm block rounded-xl">
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Main Pages Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* WhatsApp Floating Button */}
      <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 z-40 p-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-lg shadow-emerald-500/20 transition-all hover:scale-110 flex items-center justify-center cursor-pointer" aria-label="Contact WhatsApp">
        <FaWhatsapp size={22} />
      </a>

      {/* Public Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200/50 dark:border-slate-800/50 pt-16 pb-8 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 border-b border-slate-100 dark:border-slate-800 pb-12 mb-8 text-xs">
          
          {/* Logo & Newsletter */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="p-2 bg-orange-500 text-white rounded-xl">
                <FaWrench size={16} />
              </div>
              <span className="text-sm font-black bg-gradient-to-r from-orange-500 to-rose-500 bg-clip-text text-transparent tracking-tight">
                FixMyRide
              </span>
            </Link>
            <p className="text-slate-500 dark:text-slate-400 max-w-sm">
              AI-driven dispatch mechanics, digital telematics digital twins, and isolated corporate fleet logistics settings.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="max-w-xs space-y-2">
              <p className="font-bold text-[10px] uppercase text-slate-400">Subscribe to our Newsletter</p>
              <div className="flex bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                <input type="email" value={newsletterEmail} onChange={e => setNewsletterEmail(e.target.value)} placeholder="name@email.com" required className="flex-1 px-3 py-2 text-xs bg-transparent focus:outline-none" />
                <button type="submit" className="bg-orange-500 hover:bg-orange-600 px-3 text-white flex items-center justify-center transition-colors">
                  <FaPaperPlane size={10} />
                </button>
              </div>
              {subscribed && <span className="text-[10px] text-emerald-600 font-bold">Successfully subscribed!</span>}
            </form>
          </div>

          {/* Links columns */}
          <div>
            <h4 className="font-black text-slate-900 dark:text-white uppercase tracking-wider mb-4">SaaS Platform</h4>
            <ul className="space-y-2 font-semibold text-slate-500 dark:text-slate-400">
              <li><Link to="/features" className="hover:text-orange-500">Features</Link></li>
              <li><Link to="/services" className="hover:text-orange-500">Services</Link></li>
              <li><Link to="/pricing" className="hover:text-orange-500">Pricing Models</Link></li>
              <li><Link to="/become-mechanic" className="hover:text-orange-500">Become a Mechanic</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-slate-900 dark:text-white uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2 font-semibold text-slate-500 dark:text-slate-400">
              <li><Link to="/about" className="hover:text-orange-500">About Us</Link></li>
              <li><Link to="/careers" className="hover:text-orange-500">Careers</Link></li>
              <li><Link to="/press-kit" className="hover:text-orange-500">Press Kit</Link></li>
              <li><Link to="/status" className="hover:text-orange-500">System Status</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-slate-900 dark:text-white uppercase tracking-wider mb-4">Legal & Support</h4>
            <ul className="space-y-2 font-semibold text-slate-500 dark:text-slate-400">
              <li><Link to="/privacy" className="hover:text-orange-500">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-orange-500">Terms & Conditions</Link></li>
              <li><Link to="/refund" className="hover:text-orange-500">Refund Policy</Link></li>
              <li><Link to="/cookies" className="hover:text-orange-500">Cookie Policy</Link></li>
            </ul>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center text-[10px] text-slate-400 font-medium">
          <span>&copy; {new Date().getFullYear()} FixMyRide Inc. All rights reserved.</span>
          <span className="flex gap-4 mt-2 sm:mt-0">
            <Link to="/api-docs" className="hover:text-orange-500">Developer API</Link>
            <Link to="/changelog" className="hover:text-orange-500">Changelog</Link>
          </span>
        </div>
      </footer>
    </div>
  );
};

export default PublicLandingLayout;
