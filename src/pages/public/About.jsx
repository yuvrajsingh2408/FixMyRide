import React from 'react';
import { motion } from 'framer-motion';
import { FaShieldAlt, FaUsers, FaWrench, FaHandshake } from 'react-icons/fa';
import Card from '../../components/Card';

/**
 * Public About Page
 */
const About = () => {
  const values = [
    {
      title: 'Safety First',
      description: 'We enforce stringent screening guidelines for all mechanics. Your roadside safety is our absolute operational priority.',
      icon: FaShieldAlt,
      color: 'text-blue-600 bg-blue-50'
    },
    {
      title: 'Technical Excellence',
      description: 'Our certified providers possess extensive knowledge, equipped with premium tools to solve complex mechanical failure.',
      icon: FaWrench,
      color: 'text-amber-600 bg-amber-50'
    },
    {
      title: 'Transparency',
      description: 'We believe in honest partnerships. Cost calculations and location trackings are completely visible to motorists.',
      icon: FaHandshake,
      color: 'text-emerald-600 bg-emerald-50'
    },
    {
      title: 'Community Dispatch',
      description: 'Building a robust local contractor infrastructure to support quick-response rescue in rural and urban sectors alike.',
      icon: FaUsers,
      color: 'text-indigo-600 bg-indigo-50'
    }
  ];

  return (
    <div className="bg-background min-h-screen">
      
      {/* 1. Header Hero Banner */}
      <section className="py-20 bg-slate-900 text-white relative text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-4">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-bold text-primary-400 uppercase tracking-widest font-display"
          >
            Our Story
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight"
          >
            Redefining Roadside Assistance
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base text-secondary-400 max-w-xl mx-auto leading-relaxed"
          >
            FixMyRide was founded to replace slow, legacy, phone-based dispatch systems with a modern on-demand network matching motorists with certified local mechanics in real time.
          </motion.p>
        </div>
      </section>

      {/* 2. Mission & Content Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-display font-black text-secondary-900 text-2xl sm:text-3xl mb-4">
              We're on a Mission to Keep You Moving
            </h2>
            <div className="space-y-4 text-sm text-secondary-500 leading-relaxed">
              <p>
                Every year, millions of drivers are stranded on freeways and dark roads, waiting hours for tow trucks with zero pricing clarity and vague arrival times. We believe roadside emergencies shouldn't derail your day or compromise your safety.
              </p>
              <p>
                By using smart geographical matching, upfront price quotes, and a rigorous contractor onboarding framework, FixMyRide ensures a certified professional arrives at your side within minutes. Whether it's a battery swap, a flat tire, or a major mechanical failure, we've got your back.
              </p>
            </div>
          </div>
          <div className="bg-slate-200 aspect-video rounded-3xl overflow-hidden shadow-md flex items-center justify-center text-secondary-400 font-display font-bold text-sm border border-secondary-200">
            [Illustration / Photo Placeholder]
          </div>
        </div>
      </section>

      {/* 3. Core Values Grid */}
      <section className="py-20 bg-white border-y border-secondary-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-3.5 mb-16 text-center">
            <span className="text-xs font-bold text-primary-600 uppercase tracking-widest font-display bg-primary-50 px-3 py-1 rounded-full">
              Values
            </span>
            <h2 className="font-display font-black text-secondary-900 text-2xl sm:text-3xl">
              What Drives FixMyRide
            </h2>
            <p className="text-sm text-secondary-500 max-w-md">
              We anchor our operational engineering to critical service pillars.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {(values || []).map((v, idx) => {
              const Icon = v.icon;
              return (
                <Card key={idx} className="p-4" hoverable>
                  <span className={`p-3.5 rounded-2xl inline-block ${v.color}`}>
                    <Icon size={20} />
                  </span>
                  <h4 className="font-display font-bold text-secondary-800 text-base mt-4">{v.title}</h4>
                  <p className="text-xs text-secondary-500 leading-relaxed mt-2">{v.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
