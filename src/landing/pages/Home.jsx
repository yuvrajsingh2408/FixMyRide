import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { 
  FaBrain, FaRoute, FaShieldAlt, FaCarAlt, 
  FaClock, FaMapMarkerAlt, FaUsers, FaArrowRight, FaCheckCircle 
} from 'react-icons/fa';

const Home = () => {
  const [cms, setCms] = useState(null);
  const [testimonials, setTestimonials] = useState([]);
  const [faqOpen, setFaqOpen] = useState(null);

  useEffect(() => {
    // Set dynamic page SEO titles
    document.title = "FixMyRide | Enterprise Roadside Assistance SaaS";
    
    // Fetch CMS and reviews content
    axios.get('/api/v1/public/cms')
      .then(res => setCms(res.data.data))
      .catch(err => console.error(err));
      
    axios.get('/api/v1/public/testimonials')
      .then(res => setTestimonials(res.data.data))
      .catch(err => console.error(err));
  }, []);

  const stats = [
    { value: '15 Mins', label: 'Average Dispatch ETA' },
    { value: '98.6%', label: 'Incident Success Rate' },
    { value: '15,000+', label: 'Verified Technicians' },
    { value: '500+', label: 'Corporate Fleets Managed' }
  ];

  const coreFeatures = [
    { icon: FaBrain, title: 'AI Match Recommendation', desc: 'Auto-dispatches the closest, highest-rated mechanic specializing in your vehicle model.' },
    { icon: FaRoute, title: 'Fast Arrival Routing', desc: 'Predictive ETA routers bypass high traffic and road closures under live weather overlays.' },
    { icon: FaCarAlt, title: 'Digital Twin Diagnostics', desc: 'Synthesizes telemetry sensor metrics (battery, tyres, engine) to forecast breakdown risks.' }
  ];

  const plans = cms?.pricingPlans || [
    { name: 'Starter Plan', price: '$49', features: ['Up to 5 Vehicles', 'Dynamic Pricing APIs', 'Email Support'] },
    { name: 'Growth SaaS Plan', price: '$149', features: ['Up to 50 Vehicles', 'SaaS Subdomains', 'AI Auto Matcher'] },
    { name: 'Enterprise Plan', price: '$499', features: ['Unlimited Vehicles', 'Digital Twin Diagnostics', 'SLA 15min'] }
  ];

  const faqs = [
    { q: 'How does the AI Recommendation dispatcher work?', a: 'Our multi-factor scoring model ranks active mechanics by distance, rating, experience, and current workload to guarantee the fastest and most qualified assistance.' },
    { q: 'Can we white-label the software for our towing business?', a: 'Yes! FixMyRide is a fully multi-tenant SaaS. You receive a dedicated subdomain with your own primary/secondary branding colors, themes, mechanics, and pricing rules.' },
    { q: 'How do you predict vehicle parts failure risks?', a: 'By analyzing mileage, sensor telemetry inputs, and service history logs, our digital twins forecast breakdown risk percentages weeks in advance.' }
  ];

  return (
    <div className="space-y-24 pb-20">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16 lg:pt-32 lg:pb-24 bg-gradient-to-br from-slate-900 via-slate-950 to-orange-950/20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-black rounded-full uppercase tracking-wider">
              🚀 Next-Gen SaaS Platform
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              {cms?.hero?.title || 'Enterprise Roadside Assistance & Fleet SaaS'}
            </h1>
            <p className="text-slate-300 text-sm sm:text-md max-w-xl font-medium">
              {cms?.hero?.subtitle || 'Deploy auto-dispatching mechanics, track live coordinates locations, and isolate corporate workspaces on white-labeled settings.'}
            </p>
            <div className="flex gap-4">
              <Link to="/signup" className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white text-xs font-black rounded-xl shadow-lg transition-transform hover:scale-105">
                Register Workspace
              </Link>
              <Link to="/contact" className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl transition-colors">
                Request Demo Inquiry
              </Link>
            </div>
          </div>

          {/* Interactive UI Mock preview */}
          <div className="relative border border-slate-800 bg-slate-900/40 p-6 rounded-2xl shadow-2xl backdrop-blur-md hidden lg:block">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Active Dispatch Radar Map</span>
              <span className="bg-emerald-500/10 text-emerald-400 text-[9px] px-2 py-0.5 rounded-full font-black">LIVE</span>
            </div>
            <div className="h-64 bg-slate-950/60 rounded-xl border border-slate-800/50 flex flex-col justify-between p-4">
              <div className="flex gap-2 items-center">
                <FaMapMarkerAlt className="text-orange-500 animate-bounce" />
                <div>
                  <p className="text-xs font-bold text-white">Engine Overheat Warning</p>
                  <p className="text-[9px] text-slate-400">Location: Highway 101, Mile 45</p>
                </div>
              </div>
              <div className="border-t border-slate-800 pt-3">
                <p className="text-[10px] text-slate-400">Assigned Mechanic Status</p>
                <div className="flex justify-between text-xs mt-1 font-bold text-white">
                  <span>Robert Chen</span>
                  <span className="text-orange-500">ETA 12 mins</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. Animated Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 p-8 rounded-2xl shadow-xs transition-colors">
          {stats.map((s, idx) => (
            <div key={idx} className="text-center space-y-1">
              <h3 className="text-3xl font-black bg-gradient-to-r from-orange-500 to-rose-500 bg-clip-text text-transparent">{s.value}</h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Core Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">AI & Smart Features Platform</h2>
          <p className="text-sm text-slate-400 font-medium">Equipped with visual diagnostics scanners, linear forecasters, and auto-dispatch rules engines.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {coreFeatures.map((f, idx) => {
            const Icon = f.icon;
            return (
              <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 p-6 rounded-2xl shadow-xs hover:scale-[1.02] transition-all space-y-4">
                <div className="p-3 bg-orange-50 dark:bg-orange-950/30 text-orange-500 rounded-xl w-fit">
                  <Icon size={20} />
                </div>
                <h3 className="font-black text-slate-800 dark:text-white">{f.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Pricing Plans */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Simple Tiered Pricing Plans</h2>
          <p className="text-sm text-slate-400 font-medium">Select a subscription plan matching your corporate fleets size requirements.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((p, idx) => (
            <div key={idx} className={`bg-white dark:bg-slate-900 border p-8 rounded-2xl shadow-xs space-y-6 flex flex-col justify-between ${idx === 1 ? 'border-orange-500 ring-2 ring-orange-500/20' : 'border-slate-200/60 dark:border-slate-800/60'}`}>
              <div className="space-y-4">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">{p.name}</span>
                <h3 className="text-4xl font-black text-slate-900 dark:text-white">{p.price}<span className="text-xs text-slate-400 font-medium"> / month</span></h3>
                <ul className="space-y-2 text-xs font-semibold text-slate-500 dark:text-slate-400 pt-4">
                  {p.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <FaCheckCircle className="text-emerald-500" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link to="/signup" className={`w-full py-2.5 text-center font-bold text-xs rounded-xl block transition-colors ${idx === 1 ? 'bg-orange-500 hover:bg-orange-600 text-white' : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200'}`}>
                Choose {p.name}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Client Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Trusted by Industry Leaders</h2>
          <p className="text-sm text-slate-400 font-medium">See how corporate clients isolate dispatches wait times.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {(testimonials || []).map((t, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 p-6 rounded-2xl shadow-xs space-y-4">
              <p className="text-xs text-slate-500 dark:text-slate-400 italic leading-relaxed font-medium">"{t.message}"</p>
              <div className="flex gap-3 items-center">
                <span className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-xs text-slate-600 uppercase">
                  {(t.name || 'U')[0]}
                </span>
                <div>
                  <p className="font-bold text-xs text-slate-800 dark:text-white">{t.name}</p>
                  <p className="text-[10px] text-slate-400 font-semibold">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. FAQ Block */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight text-center">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {(faqs || []).map((faq, idx) => (
            <div key={idx} className="border border-slate-200/60 dark:border-slate-800/60 rounded-xl overflow-hidden">
              <button onClick={() => setFaqOpen(faqOpen === idx ? null : idx)} className="w-full px-5 py-4 text-left font-bold text-xs bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 flex justify-between items-center focus:outline-none">
                <span>{faq.q}</span>
                <span className="text-orange-500">{faqOpen === idx ? '−' : '+'}</span>
              </button>
              {faqOpen === idx && (
                <div className="px-5 py-3 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 7. Call To Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-tr from-orange-500 to-rose-500 text-white p-8 sm:p-12 rounded-3xl shadow-xl flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight">Ready to Optimize Your Logistics?</h3>
            <p className="text-xs sm:text-sm font-semibold opacity-90 max-w-lg">
              Spin up your dedicated white-labeled multi-tenant workspace platform settings in under 2 minutes.
            </p>
          </div>
          <Link to="/signup" className="px-6 py-3 bg-white text-orange-600 hover:bg-orange-50 font-black text-xs rounded-xl shadow-lg transition-transform hover:scale-105 flex items-center gap-2">
            <span>Register Now</span>
            <FaArrowRight size={10} />
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Home;
