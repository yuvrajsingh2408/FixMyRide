import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';
import { FaCarCrash } from 'react-icons/fa';
import { useTranslation } from '../context/LanguageContext';

/**
 * Premium Sticky Navigation Bar
 */
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { lang, changeLanguage } = useTranslation();

  // Handle transparent to solid transition on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleHowItWorksClick = (e) => {
    e.preventDefault();
    setIsOpen(false);
    if (location.pathname !== '/') {
      navigate('/#how-it-works');
    } else {
      const element = document.getElementById('how-it-works');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'How It Works', path: '#how-it-works', onClick: handleHowItWorksClick },
    { name: 'About', path: '/about' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  const activeStyle = ({ isActive }) =>
    `text-sm font-semibold transition-all duration-200 py-1.5 border-b-2 font-display ${
      isActive
        ? 'border-primary-500 text-primary-600'
        : 'border-transparent text-secondary-500 hover:text-secondary-900 hover:translate-y-[-1px]'
    }`;

  return (
    <nav
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md shadow-secondary-900/5 border-b border-secondary-100 py-3'
          : 'bg-white/80 backdrop-blur-xs border-b border-secondary-100/50 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-10">
          {/* Logo Section */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2.5 font-display text-xl font-black text-secondary-900 tracking-tight">
              <span className="p-2 bg-primary-500 text-white rounded-xl shadow-md shadow-primary-500/25">
                <FaCarCrash size={20} />
              </span>
              <span>
                Fix<span className="text-primary-500">My</span>Ride
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-7">
            {navLinks.map((link) => 
              link.onClick ? (
                <a
                  key={link.name}
                  href={link.path}
                  onClick={link.onClick}
                  className="text-sm font-semibold transition-all duration-200 text-secondary-500 hover:text-secondary-900 hover:translate-y-[-1px] font-display py-1.5"
                >
                  {link.name}
                </a>
              ) : (
                <NavLink key={link.path} to={link.path} className={activeStyle}>
                  {link.name}
                </NavLink>
              )
            )}
          </div>

          {/* Desktop Auth Links */}
          <div className="hidden md:flex items-center space-x-4">
            <select
              value={lang}
              onChange={(e) => changeLanguage(e.target.value)}
              className="bg-transparent text-sm font-semibold text-secondary-600 border border-secondary-200 rounded-xl px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary-500 font-display"
            >
              <option value="en">English</option>
              <option value="hi">हिन्दी</option>
              <option value="gu">ગુજરાતી</option>
            </select>
            <Link
              to="/login"
              className="text-sm font-semibold text-secondary-600 hover:text-secondary-950 transition-colors"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="inline-flex items-center justify-center text-sm font-semibold bg-primary-500 hover:bg-primary-600 text-white rounded-xl px-5 py-2.5 shadow-lg shadow-primary-500/10 hover:shadow-primary-500/20 transition-all hover:scale-[1.01] active:scale-[0.99] font-display"
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-secondary-500 hover:text-secondary-800 focus:outline-none focus-ring"
            >
              {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-secondary-100 px-4 pt-3 pb-5 space-y-2.5 shadow-lg">
          {navLinks.map((link) => 
            link.onClick ? (
              <a
                key={link.name}
                href={link.path}
                onClick={link.onClick}
                className="block px-4 py-2.5 rounded-xl text-base font-semibold text-secondary-600 hover:bg-secondary-50 hover:text-secondary-900 font-display"
              >
                {link.name}
              </a>
            ) : (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-2.5 rounded-xl text-base font-semibold transition-all font-display ${
                    isActive 
                      ? 'bg-primary-50 text-primary-600 font-bold' 
                      : 'text-secondary-600 hover:bg-secondary-50 hover:text-secondary-900'
                  }`
                }
              >
                {link.name}
              </NavLink>
            )
          )}
          <hr className="border-secondary-100 my-2" />
          <div className="grid grid-cols-2 gap-3.5 pt-2 px-2">
            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className="flex justify-center items-center py-2.5 px-4 border border-secondary-200 text-sm font-semibold rounded-xl text-secondary-700 hover:bg-secondary-50 hover:text-secondary-900 transition-colors font-display"
            >
              Login
            </Link>
            <Link
              to="/signup"
              onClick={() => setIsOpen(false)}
              className="flex justify-center items-center py-2.5 px-4 bg-primary-500 text-white text-sm font-semibold rounded-xl hover:bg-primary-600 shadow-md shadow-primary-500/10 transition-colors font-display"
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
