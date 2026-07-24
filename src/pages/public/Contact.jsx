import React, { useState } from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import Card from '../../components/Card';
import InputField from '../../components/InputField';
import Button from '../../components/Button';

/**
 * Public Contact Page
 */
const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API Submission
    setTimeout(() => {
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 800);
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value
    }));
  };

  return (
    <div className="bg-background min-h-screen">
      
      {/* 1. Header Banner */}
      <section className="py-20 bg-slate-900 text-white relative text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-4">
          <span className="text-xs font-bold text-primary-400 uppercase tracking-widest font-display">
            Get In Touch
          </span>
          <h1 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
            Contact Our Support Team
          </h1>
          <p className="text-sm sm:text-base text-secondary-400 max-w-xl mx-auto leading-relaxed">
            Have questions, billing issues, or business partnerships? Send us a message and our support team will respond within 24 hours.
          </p>
        </div>
      </section>

      {/* 2. Main Content Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Contact Details Column */}
          <div className="space-y-6 lg:col-span-1">
            <h3 className="font-display font-black text-secondary-900 text-xl tracking-tight mb-4">
              Contact Information
            </h3>
            
            <div className="bg-white border border-secondary-200/60 p-5 rounded-2xl flex gap-4">
              <span className="p-3 bg-blue-50 text-blue-600 rounded-xl shrink-0 h-11 w-11 flex items-center justify-center">
                <FaPhoneAlt size={16} />
              </span>
              <div>
                <h4 className="font-display font-bold text-secondary-800 text-sm">Emergency Hotlines</h4>
                <p className="text-xs text-secondary-500 mt-1">1-800-FIX-RIDE</p>
                <p className="text-xs text-secondary-400 mt-0.5">Toll-free, available 24/7/365</p>
              </div>
            </div>

            <div className="bg-white border border-secondary-200/60 p-5 rounded-2xl flex gap-4">
              <span className="p-3 bg-emerald-50 text-emerald-600 rounded-xl shrink-0 h-11 w-11 flex items-center justify-center">
                <FaEnvelope size={16} />
              </span>
              <div>
                <h4 className="font-display font-bold text-secondary-800 text-sm">Email Inquiries</h4>
                <p className="text-xs text-secondary-500 mt-1">support@fixmyride.com</p>
                <p className="text-xs text-secondary-400 mt-0.5">general@fixmyride.com</p>
              </div>
            </div>

            <div className="bg-white border border-secondary-200/60 p-5 rounded-2xl flex gap-4">
              <span className="p-3 bg-indigo-50 text-indigo-600 rounded-xl shrink-0 h-11 w-11 flex items-center justify-center">
                <FaMapMarkerAlt size={16} />
              </span>
              <div>
                <h4 className="font-display font-bold text-secondary-800 text-sm">Headquarters</h4>
                <p className="text-xs text-secondary-500 mt-1 leading-relaxed">
                  123 Rescue Blvd, Suite 100,<br />Motor City, MI 48201
                </p>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-2">
            <Card title="Send a Message" subtitle="Fill out the support ticketing form below">
              {submitted ? (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-2xl text-center space-y-3">
                  <h4 className="font-display font-bold text-lg">Thank You!</h4>
                  <p className="text-xs text-emerald-600 max-w-sm mx-auto">
                    Your message has been sent successfully. A customer support operator will respond via email shortly.
                  </p>
                  <Button onClick={() => setSubmitted(false)} variant="outline" className="text-xs bg-white mt-2">
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField
                      label="Your Name"
                      id="name"
                      placeholder="e.g. Jane Doe"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                    <InputField
                      label="Email Address"
                      id="email"
                      type="email"
                      placeholder="e.g. jane@gmail.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  
                  <InputField
                    label="Subject"
                    id="subject"
                    placeholder="e.g. Billing inquiry, contractor verification"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="text-xs font-semibold text-secondary-700 tracking-wide font-display">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full rounded-xl py-2.5 px-4 bg-white border border-secondary-200 text-sm text-secondary-800 focus:outline-none focus-ring min-h-[140px] hover:border-secondary-300 focus:border-primary-500 transition-colors"
                      placeholder="How can we help you?"
                    />
                  </div>

                  <div className="pt-2">
                    <Button type="submit" variant="primary" className="w-full sm:w-auto px-8">
                      Submit Message
                    </Button>
                  </div>
                </form>
              )}
            </Card>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Contact;
