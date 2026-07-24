import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCarCrash, FaWrench, FaTruckPickup, FaBolt, FaGasPump, FaKey, FaClock, FaCheckCircle, FaMapMarkerAlt, FaDollarSign, FaShieldAlt, FaStar, FaChevronDown, FaPhoneAlt } from 'react-icons/fa';
import { Helmet } from 'react-helmet-async';
import Button from '../../components/Button';
import Card from '../../components/Card';

// Animated Stats Counter Component
const StatsCounter = ({ value, duration = 1.5, suffix = '' }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(value.replace(/[^0-9.]/g, ''), 10);
    if (isNaN(end)) return;
    
    const totalMiliseconds = duration * 1000;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / 100), 10);
    const step = Math.ceil(end / 100);

    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value, duration]);

  // Handle rating formatting if needed
  const displayVal = value.includes('.') ? (count / 10).toFixed(1) : count;

  return (
    <span>
      {displayVal.toLocaleString()}
      {suffix}
    </span>
  );
};

/**
 * Public Landing Page
 */
const Home = () => {
  const navigate = useNavigate();
  const [activeFaq, setActiveFaq] = useState(null);

  // FAQ Accordion Data
  const faqs = [
    {
      q: "How fast will the mechanic arrive?",
      a: "Our average dispatch arrival time is between 12 to 18 minutes. As soon as you request assistance, our system automatically routes the nearest available certified partner to your precise location, and you can track their route in real-time."
    },
    {
      q: "How much does a tow service cost?",
      a: "We offer transparent flat-rate pricing. Standard towing start at a flat rate of $65 for the first 5 miles, with a clear per-mile rate shown before dispatch. No hidden fees or surprise upcharges."
    },
    {
      q: "Are the roadside mechanics certified and safe?",
      a: "Absolutely. Safety is our top priority. Every service provider undergoes rigorous background checks, document verification, licensing audits, and must maintain a minimum 4.5-star user rating to remain active on the platform."
    },
    {
      q: "Can I pay using my digital wallet or insurance?",
      a: "Yes, we support secure credit/debit card processing, Google Pay, Apple Pay, and digital receipts that can be directly submitted to your vehicle insurance provider for reimbursement."
    }
  ];

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="bg-background text-secondary-900 overflow-hidden">
      <Helmet>
        <title>FixMyRide | 24/7 Roadside Assistance & Mobile Mechanic Booking</title>
        <meta name="description" content="FixMyRide connects stranded motorists with nearby mobile mechanics and towing services instantly. Upfront flat rates, ETA under 20 mins, and real-time tracking." />
        <link rel="canonical" href="https://fixmyride.com" />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="FixMyRide | 24/7 Roadside Assistance & Mechanic Booking" />
        <meta property="og:description" content="Get fast roadside assistance or hire mobile mechanics nearby. Live updates, credit payments, and guaranteed service." />
        <meta property="og:url" content="https://fixmyride.com" />
        <meta property="og:image" content="https://fixmyride.com/og-image.jpg" />

        {/* Twitter Cards */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="FixMyRide Roadside Assistance Network" />
        <meta name="twitter:description" content="Emergency roadside rescue services, towing, fuel delivery, battery jumpstart, flat tires. On-site in 15 minutes." />
        <meta name="twitter:image" content="https://fixmyride.com/og-image.jpg" />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AutoRescueService",
            "name": "FixMyRide Assistance & Mechanic Booking",
            "description": "On-demand roadside assistance and certified mobile mechanic dispatch network.",
            "url": "https://fixmyride.com",
            "telephone": "+1-800-555-7433",
            "areaServed": "US",
            "priceRange": "$$",
            "offers": {
              "@type": "Offer",
              "price": "65.00",
              "priceCurrency": "USD",
              "description": "Roadside emergency rescue starting cost"
            }
          })}
        </script>
      </Helmet>
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] py-20 lg:py-28 flex items-center bg-radial from-primary-50/50 via-background to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Hero Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6 text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-primary-100 text-primary-700 rounded-full text-xs font-bold font-display uppercase tracking-wider self-start">
              <span className="h-2 w-2 rounded-full bg-primary-500 animate-pulse" />
              24/7 Immediate Help Available
            </div>
            
            <h1 className="font-display font-black text-secondary-900 text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.1]">
              Get Back on the Road.<br />
              <span className="text-primary-500">Fast & Hassle-Free.</span>
            </h1>
            
            <p className="text-base sm:text-lg text-secondary-500 max-w-xl leading-relaxed">
              FixMyRide connects stranded motorists with certified local mechanics and tow services instantly. Reliable, transparent, and dispatching rescue to your location in minutes.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button
                onClick={() => navigate('/signup')}
                variant="primary"
                size="lg"
                className="shadow-xl shadow-primary-500/20"
              >
                Book Assistance Now
              </Button>
              <Button
                onClick={() => {
                  const element = document.getElementById('how-it-works');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                variant="outline"
                size="lg"
                className="bg-white border-secondary-200 text-secondary-700 hover:bg-secondary-50"
              >
                Learn More
              </Button>
            </div>

            {/* Quick Emergency Note */}
            <div className="flex items-center gap-3.5 mt-4 p-4 bg-rose-50 border border-rose-100 rounded-2xl max-w-md">
              <span className="p-2 bg-rose-500 text-white rounded-xl">
                <FaPhoneAlt size={14} />
              </span>
              <div>
                <p className="text-xs font-bold text-rose-800 uppercase tracking-wider">Emergency Hotline</p>
                <p className="text-sm font-black text-rose-900">Call 1-800-FIX-RIDE for immediate dispatch</p>
              </div>
            </div>
          </motion.div>

          {/* Hero Graphic - Premium Custom SVG Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="hidden lg:block relative"
          >
            <div className="absolute inset-0 bg-primary-300/10 rounded-full blur-3xl filter -z-10" />
            <svg viewBox="0 0 600 450" className="w-full h-auto drop-shadow-xl" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Sky background element */}
              <circle cx="300" cy="200" r="180" fill="url(#heroGrad)" />
              {/* Road grid lines */}
              <path d="M50 380H550" stroke="#E2E8F0" strokeWidth="6" strokeLinecap="round" />
              <path d="M50 395H550" stroke="#CBD5E1" strokeWidth="4" />
              <path d="M100 380L130 420" stroke="#94A3B8" strokeWidth="3" />
              <path d="M500 380L470 420" stroke="#94A3B8" strokeWidth="3" />
              
              {/* Car Silhouette (Broken Down) */}
              <g transform="translate(100, 240)">
                <rect x="20" y="80" width="140" height="40" rx="10" fill="#94A3B8" />
                <path d="M35 80L55 45H125L145 80H35Z" fill="#64748B" />
                <circle cx="50" cy="120" r="20" fill="#1E293B" />
                <circle cx="50" cy="120" r="8" fill="#E2E8F0" />
                <circle cx="130" cy="120" r="20" fill="#1E293B" />
                <circle cx="130" cy="120" r="8" fill="#E2E8F0" />
                {/* Windshield */}
                <path d="M100 50L120 75H90V50H100Z" fill="#E2E8F0" opacity="0.6" />
                {/* Hazard Lights glow */}
                <circle cx="20" cy="90" r="10" fill="#F59E0B" className="animate-ping" opacity="0.4" />
                <circle cx="20" cy="90" r="5" fill="#F59E0B" />
              </g>

              {/* Tow Truck / Mechanic Vehicle (Rescue) */}
              <g transform="translate(300, 180)">
                {/* Truck Body */}
                <rect x="80" y="110" width="160" height="70" rx="8" fill="#2563EB" />
                <path d="M190 110L215 50H238L240 110H190Z" fill="#1E3A8A" />
                <rect x="20" y="150" width="70" height="30" fill="#475569" />
                {/* Boom/Hook Crane */}
                <path d="M20 160L85 100" stroke="#1E293B" strokeWidth="12" strokeLinecap="round" />
                <path d="M20 160L40 200H10L20 160Z" fill="#475569" />
                <path d="M10 200C10 180 50 180 50 200" stroke="#F59E0B" strokeWidth="4" />
                {/* Wheels */}
                <circle cx="110" cy="180" r="24" fill="#0F172A" />
                <circle cx="110" cy="180" r="10" fill="#E2E8F0" />
                <circle cx="210" cy="180" r="24" fill="#0F172A" />
                <circle cx="210" cy="180" r="10" fill="#E2E8F0" />
                {/* Emergency Flasher Light */}
                <circle cx="220" cy="45" r="12" fill="#F59E0B" className="animate-pulse" opacity="0.5" />
                <rect x="215" y="44" width="10" height="6" fill="#F59E0B" />
              </g>

              {/* Gradients */}
              <defs>
                <radialGradient id="heroGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#DBEAFE" />
                  <stop offset="100%" stopColor="#F8FAFC" />
                </radialGradient>
              </defs>
            </svg>
          </motion.div>

        </div>
      </section>

      {/* 2. TRUSTED STATISTICS SECTION */}
      <section className="bg-white py-14 border-y border-secondary-100 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            
            {/* Stat 1 */}
            <div className="flex flex-col gap-1.5">
              <h3 className="font-display font-black text-primary-500 text-3xl sm:text-4xl">
                <StatsCounter value="450" suffix="+" />
              </h3>
              <p className="text-xs sm:text-sm font-bold text-secondary-500 uppercase tracking-wider">Certified Mechanics</p>
            </div>

            {/* Stat 2 */}
            <div className="flex flex-col gap-1.5">
              <h3 className="font-display font-black text-primary-500 text-3xl sm:text-4xl">
                <StatsCounter value="80" suffix="+" />
              </h3>
              <p className="text-xs sm:text-sm font-bold text-secondary-500 uppercase tracking-wider">Cities Covered</p>
            </div>

            {/* Stat 3 */}
            <div className="flex flex-col gap-1.5">
              <h3 className="font-display font-black text-primary-500 text-3xl sm:text-4xl">
                <StatsCounter value="120" suffix="K+" />
              </h3>
              <p className="text-xs sm:text-sm font-bold text-secondary-500 uppercase tracking-wider">Assistance Completed</p>
            </div>

            {/* Stat 4 */}
            <div className="flex flex-col gap-1.5">
              <div className="inline-flex justify-center items-center gap-1.5 font-display font-black text-primary-500 text-3xl sm:text-4xl">
                <StatsCounter value="49" />
                <span className="text-amber-500 inline-flex items-center"><FaStar size={18} /></span>
              </div>
              <p className="text-xs sm:text-sm font-bold text-secondary-500 uppercase tracking-wider">Customer Rating</p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. SERVICES SECTION */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center" id="services">
        <div className="flex flex-col items-center gap-3.5 mb-16">
          <span className="text-xs font-bold text-primary-600 uppercase tracking-widest font-display bg-primary-50 px-3 py-1 rounded-full">
            Our Services
          </span>
          <h2 className="font-display font-black text-secondary-900 text-3xl sm:text-4xl">
            On-Demand Roadside Services
          </h2>
          <p className="text-sm sm:text-base text-secondary-500 max-w-xl">
            Select standard assistance configurations. Every rescue comes with real-time mechanic tracking and transparent pricing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Card 1: Breakdown */}
          <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.2 }}>
            <Card className="h-full text-left flex flex-col items-start gap-4 p-2" hoverable>
              <span className="p-3.5 bg-blue-50 text-blue-600 rounded-2xl">
                <FaWrench size={22} />
              </span>
              <div>
                <h4 className="font-display font-bold text-secondary-800 text-lg">Breakdown Repair</h4>
                <p className="text-xs text-secondary-500 leading-relaxed mt-2">
                  Engine heating issues, electrical diagnostics, alternator replacement, or radiator leaks resolved on the spot.
                </p>
              </div>
            </Card>
          </motion.div>

          {/* Card 2: Towing */}
          <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.2 }}>
            <Card className="h-full text-left flex flex-col items-start gap-4 p-2" hoverable>
              <span className="p-3.5 bg-indigo-50 text-indigo-600 rounded-2xl">
                <FaTruckPickup size={22} />
              </span>
              <div>
                <h4 className="font-display font-bold text-secondary-800 text-lg">Towing Service</h4>
                <p className="text-xs text-secondary-500 leading-relaxed mt-2">
                  Flatbed and wheel-lift towing options. Safe transport of your sedan, SUV, or motorcycle to certified garages.
                </p>
              </div>
            </Card>
          </motion.div>

          {/* Card 3: Flat Tyre */}
          <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.2 }}>
            <Card className="h-full text-left flex flex-col items-start gap-4 p-2" hoverable>
              <span className="p-3.5 bg-amber-50 text-amber-600 rounded-2xl">
                <FaCarCrash size={22} />
              </span>
              <div>
                <h4 className="font-display font-bold text-secondary-800 text-lg">Flat Tyre Fix</h4>
                <p className="text-xs text-secondary-500 leading-relaxed mt-2">
                  Puncture repair, spare wheel swaps, and tire air support dispatched instantly to your road location.
                </p>
              </div>
            </Card>
          </motion.div>

          {/* Card 4: Battery Jump Start */}
          <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.2 }}>
            <Card className="h-full text-left flex flex-col items-start gap-4 p-2" hoverable>
              <span className="p-3.5 bg-rose-50 text-rose-600 rounded-2xl">
                <FaBolt size={22} />
              </span>
              <div>
                <h4 className="font-display font-bold text-secondary-800 text-lg">Battery Jumpstart</h4>
                <p className="text-xs text-secondary-500 leading-relaxed mt-2">
                  Emergency battery jump start, wiring review, or a completely new replacement battery delivered to your spot.
                </p>
              </div>
            </Card>
          </motion.div>

          {/* Card 5: Fuel Delivery */}
          <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.2 }}>
            <Card className="h-full text-left flex flex-col items-start gap-4 p-2" hoverable>
              <span className="p-3.5 bg-emerald-50 text-emerald-600 rounded-2xl">
                <FaGasPump size={22} />
              </span>
              <div>
                <h4 className="font-display font-bold text-secondary-800 text-lg">Fuel Delivery</h4>
                <p className="text-xs text-secondary-500 leading-relaxed mt-2">
                  Run out of gas? We'll deliver up to 3 gallons of regular, premium fuel, or diesel to get you to the next station.
                </p>
              </div>
            </Card>
          </motion.div>

          {/* Card 6: Lockout Assistance */}
          <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.2 }}>
            <Card className="h-full text-left flex flex-col items-start gap-4 p-2" hoverable>
              <span className="p-3.5 bg-teal-50 text-teal-600 rounded-2xl">
                <FaKey size={22} />
              </span>
              <div>
                <h4 className="font-display font-bold text-secondary-800 text-lg">Lockout Assistance</h4>
                <p className="text-xs text-secondary-500 leading-relaxed mt-2">
                  Keys locked in car? Professional damage-free entry tools operated by verified locksmiths to unlock your car.
                </p>
              </div>
            </Card>
          </motion.div>

        </div>
      </section>

      {/* 4. HOW IT WORKS SECTION */}
      <section className="py-24 bg-slate-900 text-white relative" id="how-it-works">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex flex-col items-center gap-3.5 mb-16">
            <span className="text-xs font-bold text-primary-400 uppercase tracking-widest font-display bg-primary-950/40 border border-primary-900 px-3 py-1 rounded-full">
              Process
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white">
              How It Works
            </h2>
            <p className="text-sm sm:text-base text-secondary-400 max-w-xl">
              Get back on the road in four simple steps. Modern dispatch tech working for your convenience.
            </p>
          </div>

          {/* Grid Process Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center gap-4 relative group">
              <div className="h-16 w-16 rounded-2xl bg-secondary-800 text-primary-500 flex items-center justify-center font-display font-black text-2xl border border-secondary-700/50 shadow-lg group-hover:bg-primary-500 group-hover:text-white transition-all duration-300">
                1
              </div>
              <h4 className="font-display font-bold text-white text-base">Request Assistance</h4>
              <p className="text-xs text-secondary-400 leading-relaxed max-w-xs">
                Select your service needs and input your exact location on our mobile dashboard.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center gap-4 relative group">
              <div className="h-16 w-16 rounded-2xl bg-secondary-800 text-primary-500 flex items-center justify-center font-display font-black text-2xl border border-secondary-700/50 shadow-lg group-hover:bg-primary-500 group-hover:text-white transition-all duration-300">
                2
              </div>
              <h4 className="font-display font-bold text-white text-base">Get Upfront Estimate</h4>
              <p className="text-xs text-secondary-400 leading-relaxed max-w-xs">
                See transparent price estimates instantly before any mechanic dispatching.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center gap-4 relative group">
              <div className="h-16 w-16 rounded-2xl bg-secondary-800 text-primary-500 flex items-center justify-center font-display font-black text-2xl border border-secondary-700/50 shadow-lg group-hover:bg-primary-500 group-hover:text-white transition-all duration-300">
                3
              </div>
              <h4 className="font-display font-bold text-white text-base">Mechanic Dispatched</h4>
              <p className="text-xs text-secondary-400 leading-relaxed max-w-xs">
                Nearest certified mechanic is matched, and you can track their route live.
              </p>
            </div>

            {/* Step 4 */}
            <div className="flex flex-col items-center text-center gap-4 relative group">
              <div className="h-16 w-16 rounded-2xl bg-secondary-800 text-primary-500 flex items-center justify-center font-display font-black text-2xl border border-secondary-700/50 shadow-lg group-hover:bg-primary-500 group-hover:text-white transition-all duration-300">
                4
              </div>
              <h4 className="font-display font-bold text-white text-base">Problem Solved</h4>
              <p className="text-xs text-secondary-400 leading-relaxed max-w-xs">
                Vehicle is repaired on the spot or towed safely to a certified service center.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE FIXMYRIDE */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex flex-col items-center gap-3.5 mb-16">
          <span className="text-xs font-bold text-primary-600 uppercase tracking-widest font-display bg-primary-50 px-3 py-1 rounded-full">
            Why Us
          </span>
          <h2 className="font-display font-black text-secondary-900 text-3xl sm:text-4xl">
            Why Choose FixMyRide
          </h2>
          <p className="text-sm sm:text-base text-secondary-500 max-w-xl">
            Designed to replace slow legacy towing networks with instant, digital safety systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Item 1 */}
          <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl text-left flex gap-4">
            <span className="p-3 bg-blue-50 text-blue-600 rounded-xl shrink-0 h-11 w-11 flex items-center justify-center">
              <FaClock size={18} />
            </span>
            <div>
              <h4 className="font-display font-bold text-secondary-800 text-sm">24/7 Availability</h4>
              <p className="text-xs text-secondary-400 leading-relaxed mt-1.5">
                Our operations and local mechanic dispatcher networks are fully operational day and night, 365 days a year.
              </p>
            </div>
          </div>

          {/* Item 2 */}
          <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl text-left flex gap-4">
            <span className="p-3 bg-emerald-50 text-emerald-600 rounded-xl shrink-0 h-11 w-11 flex items-center justify-center">
              <FaCheckCircle size={18} />
            </span>
            <div>
              <h4 className="font-display font-bold text-secondary-800 text-sm">Verified Mechanics</h4>
              <p className="text-xs text-secondary-400 leading-relaxed mt-1.5">
                Every single service partner is strictly audited, licensed, certified, and fully insured.
              </p>
            </div>
          </div>

          {/* Item 3 */}
          <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl text-left flex gap-4">
            <span className="p-3 bg-indigo-50 text-indigo-600 rounded-xl shrink-0 h-11 w-11 flex items-center justify-center">
              <FaMapMarkerAlt size={18} />
            </span>
            <div>
              <h4 className="font-display font-bold text-secondary-800 text-sm">Live Location Tracking</h4>
              <p className="text-xs text-secondary-400 leading-relaxed mt-1.5">
                No guessing game. Watch the real-time location and progress of your mechanic directly on the map.
              </p>
            </div>
          </div>

          {/* Item 4 */}
          <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl text-left flex gap-4">
            <span className="p-3 bg-amber-50 text-amber-600 rounded-xl shrink-0 h-11 w-11 flex items-center justify-center">
              <FaDollarSign size={18} />
            </span>
            <div>
              <h4 className="font-display font-bold text-secondary-800 text-sm">Transparent Pricing</h4>
              <p className="text-xs text-secondary-400 leading-relaxed mt-1.5">
                No hidden callout fees. Review your complete digital invoice estimate before the technician is dispatched.
              </p>
            </div>
          </div>

          {/* Item 5 */}
          <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl text-left flex gap-4">
            <span className="p-3 bg-rose-50 text-rose-600 rounded-xl shrink-0 h-11 w-11 flex items-center justify-center">
              <FaBolt size={18} />
            </span>
            <div>
              <h4 className="font-display font-bold text-secondary-800 text-sm">Fast Response Times</h4>
              <p className="text-xs text-secondary-400 leading-relaxed mt-1.5">
                Our matching algorithm ensures dispatch and arrival averages stay under 15 minutes.
              </p>
            </div>
          </div>

          {/* Item 6 */}
          <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl text-left flex gap-4">
            <span className="p-3 bg-teal-50 text-teal-600 rounded-xl shrink-0 h-11 w-11 flex items-center justify-center">
              <FaShieldAlt size={18} />
            </span>
            <div>
              <h4 className="font-display font-bold text-secondary-800 text-sm">Trusted Secure Platform</h4>
              <p className="text-xs text-secondary-400 leading-relaxed mt-1.5">
                Built-in digital payment gateways, safety checks, and customer support wrappers.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 6. TESTIMONIALS SECTION */}
      <section className="py-24 bg-slate-50 border-t border-secondary-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex flex-col items-center gap-3.5 mb-16">
            <span className="text-xs font-bold text-primary-600 uppercase tracking-widest font-display bg-primary-50 px-3 py-1 rounded-full">
              Reviews
            </span>
            <h2 className="font-display font-black text-secondary-900 text-3xl sm:text-4xl">
              What Our Customers Say
            </h2>
            <p className="text-sm sm:text-base text-secondary-500 max-w-xl">
              Read real rescue stories from drivers who got back on the road safely.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Review 1 */}
            <Card className="text-left flex flex-col justify-between p-4" hoverable>
              <div className="space-y-4">
                <div className="flex text-amber-500 gap-1">
                  {[...Array(5)].map((_, i) => <FaStar key={i} size={14} />)}
                </div>
                <p className="text-sm text-secondary-600 leading-relaxed italic">
                  "FixMyRide literally saved my night! Had a flat tire on the freeway shoulder at 2 AM, and the dispatcher got a mechanic out to me in 12 minutes. The pricing was exactly as estimated."
                </p>
              </div>
              <div className="flex items-center gap-3 mt-6 border-t border-secondary-100 pt-4">
                <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">DK</div>
                <div>
                  <h5 className="text-xs font-bold text-secondary-800">David K.</h5>
                  <p className="text-[10px] text-secondary-400 font-semibold uppercase">Tesla Model Y</p>
                </div>
              </div>
            </Card>

            {/* Review 2 */}
            <Card className="text-left flex flex-col justify-between p-4" hoverable>
              <div className="space-y-4">
                <div className="flex text-amber-500 gap-1">
                  {[...Array(5)].map((_, i) => <FaStar key={i} size={14} />)}
                </div>
                <p className="text-sm text-secondary-600 leading-relaxed italic">
                  "The alternator on my car failed on my way to work. Requested a tow through the app, and the tow truck was there in 15 minutes. Very professional service and clean digital tracking."
                </p>
              </div>
              <div className="flex items-center gap-3 mt-6 border-t border-secondary-100 pt-4">
                <div className="h-9 w-9 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-sm">SP</div>
                <div>
                  <h5 className="text-xs font-bold text-secondary-800">Sarah P.</h5>
                  <p className="text-[10px] text-secondary-400 font-semibold uppercase">Ford Explorer</p>
                </div>
              </div>
            </Card>

            {/* Review 3 */}
            <Card className="text-left flex flex-col justify-between p-4" hoverable>
              <div className="space-y-4">
                <div className="flex text-amber-500 gap-1">
                  {[...Array(5)].map((_, i) => <FaStar key={i} size={14} />)}
                </div>
                <p className="text-sm text-secondary-600 leading-relaxed italic">
                  "Needed lockout service when my key fob battery died inside my car at a shopping mall. Locked out assistant arrived in 14 minutes. Saved me hours of waiting for standard insurance tow lines."
                </p>
              </div>
              <div className="flex items-center gap-3 mt-6 border-t border-secondary-100 pt-4">
                <div className="h-9 w-9 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center font-bold text-sm">AR</div>
                <div>
                  <h5 className="text-xs font-bold text-secondary-800">Alex R.</h5>
                  <p className="text-[10px] text-secondary-400 font-semibold uppercase">Honda Civic</p>
                </div>
              </div>
            </Card>

          </div>
        </div>
      </section>

      {/* 7. EMERGENCY CALL TO ACTION SECTION */}
      <section className="py-20 bg-primary-600 text-white relative text-center">
        <div className="absolute inset-0 bg-secondary-950/10 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center gap-6">
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl leading-tight">
            Stranded? Get Immediate Emergency Dispatch
          </h2>
          <p className="text-sm sm:text-base text-primary-100 max-w-xl leading-relaxed">
            No registration needed for emergency tow dispatch calls. Contact our direct operator line now to bypass queue times.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <a
              href="tel:1-800-555-0199"
              className="inline-flex items-center justify-center gap-3 bg-white text-primary-700 font-display font-black text-base px-8 py-4 rounded-2xl shadow-xl hover:bg-primary-50 transition-all hover:scale-[1.01]"
            >
              <FaPhoneAlt size={16} />
              <span>Call 1-800-FIX-RIDE</span>
            </a>
            <Button
              onClick={() => navigate('/signup')}
              variant="secondary"
              size="lg"
              className="bg-secondary-900 border border-transparent text-white hover:bg-secondary-950"
            >
              Book Service Online
            </Button>
          </div>
        </div>
      </section>

      {/* 8. FAQ ACCORDION SECTION */}
      <section className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center" id="faq">
        <div className="flex flex-col items-center gap-3.5 mb-16">
          <span className="text-xs font-bold text-primary-600 uppercase tracking-widest font-display bg-primary-50 px-3 py-1 rounded-full">
            Support
          </span>
          <h2 className="font-display font-black text-secondary-900 text-3xl sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-secondary-500 max-w-xl">
            Everything you need to know about dispatch times, prices, and vehicle coverage.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4 text-left">
          {(faqs || []).map((faq, index) => {
            const isOpen = activeFaq === index;
            return (
              <div
                key={index}
                className="bg-white border border-secondary-200/60 rounded-2xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 font-display font-bold text-secondary-800 text-sm sm:text-base cursor-pointer focus:outline-none"
                >
                  <span>{faq.q}</span>
                  <span className={`text-secondary-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-primary-500' : ''}`}>
                    <FaChevronDown size={14} />
                  </span>
                </button>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-secondary-500 leading-relaxed border-t border-secondary-50/50">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};

export default Home;
