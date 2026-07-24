import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown, FaSearch } from 'react-icons/fa';
import InputField from '../../components/InputField';

/**
 * Public FAQ & Help Center Page
 */
const FAQ = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [activeIndex, setActiveIndex] = useState(null);

  const categories = [
    { id: 'all', name: 'All Questions' },
    { id: 'booking', name: 'Booking & Dispatch' },
    { id: 'payments', name: 'Pricing & Payments' },
    { id: 'safety', name: 'Safety & Mechanics' }
  ];

  const faqData = [
    {
      q: "How fast will the mechanic arrive?",
      a: "Our average dispatch arrival time is between 12 to 18 minutes. As soon as you request assistance, our system automatically routes the nearest available certified partner to your precise location, and you can track their route in real-time.",
      cat: 'booking'
    },
    {
      q: "How much does a tow service cost?",
      a: "We offer transparent flat-rate pricing. Standard towing starts at a flat rate of $65 for the first 5 miles, with a clear per-mile rate shown before dispatch. No hidden fees or surprise upcharges.",
      cat: 'payments'
    },
    {
      q: "Are the roadside mechanics certified and safe?",
      a: "Absolutely. Safety is our top priority. Every service provider undergoes rigorous background checks, document verification, licensing audits, and must maintain a minimum 4.5-star user rating to remain active on the platform.",
      cat: 'safety'
    },
    {
      q: "Can I pay using my digital wallet or insurance?",
      a: "Yes, we support secure credit/debit card processing, Google Pay, Apple Pay, and digital receipts that can be directly submitted to your vehicle insurance provider for reimbursement.",
      cat: 'payments'
    },
    {
      q: "What types of vehicles do you support?",
      a: "We support standard consumer vehicles (sedans, coupes, hatchbacks), hybrid/electric cars, SUVs, light pickup trucks, and motorcycles. Large commercial semi-trucks are currently not supported.",
      cat: 'booking'
    },
    {
      q: "Do I need to stay with my vehicle until the mechanic arrives?",
      a: "For safety reasons, we recommend staying in a safe area near your vehicle (e.g. behind highway barriers or inside a building). You can use our live tracking to monitor their arrival and meet them at the vehicle.",
      cat: 'safety'
    }
  ];

  // Filter FAQs based on tab and search query
  const filteredFaqs = faqData.filter(faq => {
    const matchesTab = activeTab === 'all' || faq.cat === activeTab;
    const matchesSearch = faq.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          faq.a.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="bg-background min-h-screen">
      
      {/* 1. Header Hero */}
      <section className="py-20 bg-slate-900 text-white relative text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-4 items-center">
          <span className="text-xs font-bold text-primary-400 uppercase tracking-widest font-display">
            Support Center
          </span>
          <h1 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-sm sm:text-base text-secondary-400 max-w-xl leading-relaxed">
            Search our help directory or select categories below to resolve inquiries about dispatch, billing, and verify mechanic policies.
          </p>

          {/* Search box overlay */}
          <div className="w-full max-w-md mt-6">
            <InputField
              id="faq-search"
              placeholder="Search help topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              icon={FaSearch}
              className="text-left"
            />
          </div>
        </div>
      </section>

      {/* 2. Main FAQ Section */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {(categories || []).map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveTab(cat.id);
                setActiveIndex(null);
              }}
              className={`px-4.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer font-display ${
                activeTab === cat.id
                  ? 'bg-primary-500 text-white shadow-md shadow-primary-500/10'
                  : 'bg-white hover:bg-secondary-50 text-secondary-600 border border-secondary-200/60'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {(!filteredFaqs || filteredFaqs.length === 0) ? (
            <div className="text-center py-10 bg-white border border-secondary-200/60 rounded-2xl p-6">
              <p className="text-secondary-400 text-sm">No questions match your search query. Try typing another keyword.</p>
            </div>
          ) : (
            (filteredFaqs || []).map((faq, idx) => {
              const isOpen = activeIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white border border-secondary-200/65 rounded-2xl overflow-hidden transition-all duration-350 shadow-xs"
                >
                  <button
                    onClick={() => setActiveIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 font-display font-bold text-secondary-800 text-sm sm:text-base text-left cursor-pointer focus:outline-none"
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
            })
          )}
        </div>
      </section>

    </div>
  );
};

export default FAQ;
