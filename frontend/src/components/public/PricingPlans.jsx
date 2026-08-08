import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GYM_DETAILS } from '../../utils/constants';
import { Check, Flame, GraduationCap } from 'lucide-react';

export default function PricingPlans() {
  return (
    <section id="fees" className="py-24 px-4 max-w-7xl mx-auto relative">
      {/* Background Accent */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-[#fff600]/10 blur-[160px] rounded-full pointer-events-none"></div>

      <div className="text-center mb-16">
        <span className="text-[#fff600] font-bold text-xs uppercase tracking-widest bg-[#fff600]/10 border border-[#fff600]/30 py-2 px-5 rounded-full shadow-glow-soft">
          FEES STRUCTURE
        </span>
        <h2 className="text-3xl sm:text-5xl font-black font-heading uppercase text-white mt-4">
          TRANSPARENT & AFFORDABLE <span className="text-gradient-gold">MEMBERSHIP</span>
        </h2>
        <p className="text-zinc-400 max-w-xl mx-auto text-sm mt-3">
          Join Ilayarasanendal's premier imported bio-mechanical facility with no hidden fees or long-term lock-ins.
        </p>
      </div>

      {/* Student Discount Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12 max-w-4xl mx-auto glass-panel p-4 sm:p-6 rounded-3xl border border-[#fff600]/40 bg-gradient-to-r from-[#fff600]/15 via-[#fff600]/5 to-transparent flex flex-col sm:flex-row items-center justify-between gap-4 shadow-glow-soft"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#fff600]/20 border border-[#fff600]/40 flex items-center justify-center shrink-0">
            <GraduationCap className="w-6 h-6 text-[#fff600]" />
          </div>
          <div>
            <span className="text-xs font-bold text-[#fff600] tracking-wider uppercase">SPECIAL STUDENT OFFER</span>
            <h3 className="text-lg font-bold text-white">SCHOOL & COLLEGE STUDENTS GET DISCOUNT ON ALL PLANS</h3>
            <p className="text-xs text-zinc-400">Present a valid student ID at check-in to claim your discount!</p>
          </div>
        </div>
        <Link to="/student-register" className="btn-gold py-2.5 px-5 text-xs whitespace-nowrap flex items-center gap-2 shadow-glow-gold">
          <span>Claim 20% Student Offer</span> <GraduationCap className="w-4 h-4" />
        </Link>
      </motion.div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {GYM_DETAILS.fees.filter(f => !f.isAddon).map((plan, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ y: -8 }}
            className={`glass-card p-6 rounded-3xl border relative flex flex-col justify-between transition-all duration-300 ${plan.popular
                ? 'border-[#fff600] shadow-glow-gold bg-gradient-to-b from-[#fff600]/10 via-black to-black'
                : 'border-zinc-800 hover:border-[#fff600]/40'
              }`}
          >
            {plan.popular && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#fff600] text-black font-black text-[11px] uppercase py-1 px-4 rounded-full shadow-md flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-black" /> {plan.tag}
              </div>
            )}

            <div>
              <h3 className="text-xl font-bold text-white font-heading">{plan.duration}</h3>
              <p className="text-xs text-zinc-400 capitalize mb-4">{plan.period} billing</p>

              <div className="mb-6">
                <span className="text-3xl sm:text-4xl font-black text-white">₹{plan.price}</span>
                <span className="text-xs text-zinc-500 line-through ml-2">₹{plan.original}</span>
              </div>

              <ul className="space-y-2.5 mb-8 text-xs text-zinc-300">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#fff600] shrink-0" /> Imported Bio-Mechanical Machines
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#fff600] shrink-0" /> Unisex Training Access
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#fff600] shrink-0" /> Weight Loss / Gain Guidance
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#fff600] shrink-0" /> Digital QR Attendance Pass
                </li>
              </ul>
            </div>

            <Link
              to="/register"
              className={plan.popular ? "btn-gold w-full text-xs text-center" : "btn-outline-gold w-full text-xs text-center"}
            >
              Get Started
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Addons Grid */}
      <div className="mt-12">
        <h3 className="text-center text-xl font-bold text-white mb-6 uppercase font-heading">
          SPECIALIZED ADD-ON SERVICES
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {GYM_DETAILS.fees.filter(f => f.isAddon).map((addon, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.02 }}
              className="glass-panel p-6 rounded-2xl border border-zinc-800 flex items-center justify-between"
            >
              <div>
                <span className="text-[10px] font-bold text-[#fff600] uppercase tracking-widest">ADD-ON PROGRAM</span>
                <h4 className="text-lg font-bold text-white">{addon.duration}</h4>
                <p className="text-xs text-zinc-400">Customized diet chart & 1-on-1 coaching</p>
                <div className="mt-2">
                  <span className="text-2xl font-black text-white">₹{addon.price}</span>
                  <span className="text-xs text-zinc-500 line-through ml-2">₹{addon.original}</span>
                  <span className="text-xs text-zinc-400"> / month</span>
                </div>
              </div>
              <Link to="/register" className="btn-outline-gold text-xs py-2 px-4 whitespace-nowrap">
                Select Addon
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
