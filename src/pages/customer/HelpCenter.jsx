import React, { useState } from 'react';
import Card from '../../components/Card';
import InputField from '../../components/InputField';
import Button from '../../components/Button';
import StatusBadge from '../../components/StatusBadge';
import { FaQuestionCircle, FaHeadphones, FaFileAlt, FaCheckCircle, FaChevronDown, FaChevronUp } from 'react-icons/fa';

const HelpCenter = () => {
  // FAQs State
  const [openFaqIdx, setOpenFaqIdx] = useState(null);

  // Complaint form states
  const [complaints, setComplaints] = useState([
    { id: 'TCK-8891', category: 'Billing', subject: 'Towing fee double charge', status: 'Under Review', date: '2026-06-25' },
    { id: 'TCK-7712', category: 'App Issue', subject: 'Location detector not working', status: 'Completed', date: '2026-05-18' }
  ]);

  const [formData, setFormData] = useState({ category: 'Billing', bookingId: '', subject: '', details: '' });
  const [success, setSuccess] = useState(false);

  const faqs = [
    {
      q: 'How far is towing covered under my membership?',
      a: 'FixMyRide premium memberships cover towing callouts free of charge up to 15 miles from the initial breakdown coordinates. Towing beyond 15 miles is charged at a flat rate of $2.50 per mile.'
    },
    {
      q: 'Can I add multiple vehicles to my account garage?',
      a: 'Yes, you can register unlimited vehicles (Sedans, SUVs, Trucks, Motorcycles) in your FixMyRide Garage. When submitting a rescue dispatch request, simply choose the specific vehicle experiencing issues from the dropdown select list.'
    },
    {
      q: 'What is the base callout fee for flat tyres?',
      a: 'The flat tyre base callout fee is $80.00. This includes roadside technician dispatch, tyre plug services, and labor. If tyre replacement is required, parts charges will apply additionally.'
    },
    {
      q: 'How does the live tracking simulation update?',
      a: 'Once a mechanic accepts your emergency booking, our system automatically animates their GPS tracking path towards your vehicle coordinates, updating statuses from Accepted to Arrived in real-time.'
    }
  ];

  const handleToggleFaq = (idx) => {
    setOpenFaqIdx(idx === openFaqIdx ? null : idx);
  };

  const handleComplaintSubmit = (e) => {
    e.preventDefault();
    if (!formData.subject.trim() || !formData.details.trim()) return;

    const newTicket = {
      id: `TCK-${Math.floor(1000 + Math.random() * 9000)}`,
      category: formData.category,
      subject: formData.subject,
      status: 'Pending Dispatch',
      date: new Date().toISOString().split('T')[0]
    };

    setComplaints((prev) => [newTicket, ...prev]);
    setFormData({ category: 'Billing', bookingId: '', subject: '', details: '' });
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col gap-1.5">
        <h1 className="font-display font-black text-secondary-800 text-3xl">Help & Support</h1>
        <p className="text-secondary-500 text-sm">Find answers in FAQs or contact our support representatives instantly.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* FAQs and Support Tickets (2/3 cols) */}
        <div className="lg:col-span-2 space-y-6">
          {/* FAQs Accordion */}
          <Card title="Frequently Asked Questions" subtitle="Quick platform answers">
            <div className="space-y-3">
              {(faqs || []).map((faq, idx) => {
                const isOpen = idx === openFaqIdx;
                return (
                  <div key={idx} className="border border-secondary-200/60 rounded-xl overflow-hidden bg-white">
                    <button
                      onClick={() => handleToggleFaq(idx)}
                      className="w-full px-5 py-4 text-left font-display font-bold text-xs text-secondary-750 flex justify-between items-center hover:bg-secondary-50/50 transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <FaQuestionCircle className="text-primary-500 shrink-0" size={13} />
                        {faq.q}
                      </span>
                      {isOpen ? <FaChevronUp size={11} className="text-secondary-400" /> : <FaChevronDown size={11} className="text-secondary-400" />}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 pt-1 text-xs text-secondary-500 font-medium leading-relaxed border-t border-secondary-100 bg-secondary-50/20 text-left">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Ticket status logs */}
          <Card title="My Support Tickets" subtitle="Active complaints log">
            {(!complaints || complaints.length === 0) ? (
              <p className="text-center text-xs text-secondary-400 py-4 font-semibold">No complaints raised yet.</p>
            ) : (
              <div className="divide-y divide-secondary-100/60 font-semibold text-xs text-secondary-500">
                {(complaints || []).map((t) => (
                  <div key={t.id} className="py-3.5 flex flex-wrap justify-between items-center gap-3 text-left">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-secondary-800 text-xs">{t.subject}</span>
                        <span className="text-[10px] text-secondary-400 font-bold font-display uppercase tracking-wider bg-secondary-100 px-2 py-0.5 rounded">
                          {t.category}
                        </span>
                      </div>
                      <p className="text-[10px] text-secondary-400 font-bold">Ticket: {t.id} • Opened: {t.date}</p>
                    </div>
                    <StatusBadge status={t.status} />
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Support Forms Panel (1/3 cols) */}
        <div className="space-y-6">
          {/* Quick Contact options */}
          <Card title="Quick Contact" subtitle="Helpdesk operators">
            <div className="space-y-4 text-xs font-semibold text-secondary-500 text-left">
              <div className="p-4 bg-primary-50 text-primary-800 rounded-xl border border-primary-100/30 flex gap-3">
                <FaHeadphones size={18} className="shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-display font-extrabold text-xs text-secondary-800">Support Helpline</h5>
                  <p className="text-[10px] text-secondary-500 mt-1">Available 24/7 for active breakdowns.</p>
                  <p className="text-sm font-black text-primary-600 mt-1.5">+1 (800) 555-RIDE</p>
                </div>
              </div>
              
              <div className="space-y-1 pl-1">
                <p className="text-[10px] text-secondary-400 font-bold uppercase tracking-wider font-display">Email Helpdesk</p>
                <p className="text-secondary-800 font-bold">help@fixmyride.com</p>
              </div>
            </div>
          </Card>

          {/* Raise Complaint form */}
          <Card title="Raise a Ticket" subtitle="File formal support request">
            <form onSubmit={handleComplaintSubmit} className="space-y-4">
              <div className="flex flex-col gap-1.5 text-left">
                <label className="text-xs font-semibold text-secondary-700 tracking-wide font-display">
                  Complaint Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full rounded-xl py-2.5 px-4 bg-white border border-secondary-200 text-xs font-bold text-secondary-855 focus:outline-none focus-ring"
                >
                  <option value="Billing">Billing Dispute</option>
                  <option value="Mechanic Behavior">Mechanic Conduct</option>
                  <option value="Arrival Delay">Arrival SLA breach</option>
                  <option value="App Issue">App Bug / Glitch</option>
                </select>
              </div>

              <InputField
                label="Booking ID (Optional)"
                id="ticket-booking-id"
                value={formData.bookingId}
                onChange={(e) => setFormData({ ...formData, bookingId: e.target.value.toUpperCase() })}
                placeholder="e.g. FMR-89021"
              />

              <InputField
                label="Subject"
                id="ticket-subject"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Brief summary of issue"
                required
              />

              <div className="flex flex-col gap-1.5 text-left">
                <label className="text-xs font-semibold text-secondary-700 tracking-wide font-display">
                  Incident Details
                </label>
                <textarea
                  value={formData.details}
                  onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  required
                  rows={3}
                  className="w-full rounded-xl py-2 px-3 bg-white border border-secondary-200 text-xs text-secondary-800 focus:outline-none focus-ring"
                  placeholder="Provide date, responder details and explanation..."
                />
              </div>

              {success && (
                <div className="flex items-center gap-1.5 text-[10px] text-emerald-600 font-bold justify-center">
                  <FaCheckCircle /> Support ticket logged!
                </div>
              )}

              <Button type="submit" variant="primary" className="w-full text-xs py-2.5" icon={FaFileAlt}>
                Raise Complaint
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;
