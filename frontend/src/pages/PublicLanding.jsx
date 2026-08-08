import React, { useState } from 'react';
import { motion } from 'framer-motion';
import AnimatedTicker from '../components/public/AnimatedTicker';
import CoreOfferings from '../components/public/CoreOfferings';
import About from '../components/public/About';
import Specialties from '../components/public/Specialties';
import PricingPlans from '../components/public/PricingPlans';
import BmiCalculator from '../components/public/BmiCalculator';
import Contact from '../components/public/Contact';
import Faq from '../components/public/Faq';
import Footer from '../components/public/Footer';
import EquipmentGallery from '../components/public/EquipmentGallery';
import Transformations from '../components/public/Transformations';
import { GYM_DETAILS } from '../utils/constants';
import { ShieldCheck, Flame, User, LogOut, ArrowRight, GraduationCap, Menu, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';

function MainHeader() {
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="glass-panel sticky top-0 z-50 border-b border-zinc-900 bg-black/95 backdrop-blur-2xl"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4 min-h-[85px]">
        {/* Brand Logo & Title */}
        <Link to="/" className="flex items-center gap-3.5 group shrink-0 mr-4">
          <motion.div
            whileHover={{ scale: 1.06 }}
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-zinc-950 p-1 flex items-center justify-center border-2 border-[#fff600] shadow-[0_0_18px_rgba(255,246,0,0.4)] overflow-hidden shrink-0 transition-transform cursor-pointer"
          >
            <img src="/ak-logo.png" alt="AK FITNESS ZONE Logo" className="w-full h-full object-cover rounded-full" />
          </motion.div>
          <div className="flex flex-col justify-center">
            <h1 className="text-lg sm:text-xl font-black font-heading tracking-wider text-white group-hover:text-[#fff600] transition-colors whitespace-nowrap">
              AK <span className="text-gradient-gold">FITNESS ZONE</span>
            </h1>
            <p className="text-[9px] sm:text-[10px] text-[#fff600] font-bold tracking-widest uppercase whitespace-nowrap">
              {GYM_DETAILS.subtitle}
            </p>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-5 xl:gap-7 font-bold text-xs uppercase tracking-wider text-zinc-300 whitespace-nowrap mx-auto">
          <a href="#about" className="hover:text-[#fff600] transition-colors px-1 py-1">About</a>
          <a href="#transformations" className="hover:text-[#fff600] transition-colors text-[#fff600] flex items-center gap-1.5 font-extrabold px-2 py-1 rounded bg-[#fff600]/10 border border-[#fff600]/30 shadow-glow-soft">
            <Flame className="w-3.5 h-3.5 text-[#fff600] animate-pulse" /> Transformations
          </a>
          <a href="#equipment" className="hover:text-[#fff600] transition-colors px-1 py-1">Machines</a>
          <a href="#specialties" className="hover:text-[#fff600] transition-colors px-1 py-1">Specialties</a>
          <a href="#core-offerings" className="hover:text-[#fff600] transition-colors px-1 py-1">Core Offerings</a>
          <a href="#fees" className="hover:text-[#fff600] transition-colors px-1 py-1">Fees Structure</a>
          <a href="#contact" className="hover:text-[#fff600] transition-colors px-1 py-1">Contact</a>
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          {user ? (
            <div className="flex items-center gap-3">
              <Link
                to={user.role === 'ADMIN' ? '/admin' : user.role === 'TRAINER' ? '/trainer' : '/dashboard'}
                className="btn-gold text-xs py-2.5 px-5 whitespace-nowrap flex items-center gap-2"
              >
                <User className="w-3.5 h-3.5" /> Dashboard ({user.role})
              </Link>
              <button
                onClick={logout}
                className="p-2.5 text-zinc-400 hover:text-[#fff600] bg-zinc-950 rounded-xl border border-zinc-800 transition"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login" className="btn-outline-gold text-xs py-2.5 px-5 whitespace-nowrap">
                Sign In
              </Link>
              <Link to="/register" className="btn-gold text-xs py-2.5 px-5 whitespace-nowrap shadow-glow-gold">
                Join Now
              </Link>
            </div>
          )}
        </div>

        {/* Mobile / Laptop Menu Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="xl:hidden p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="xl:hidden border-t border-zinc-900 bg-black/95 px-6 py-6 space-y-4 text-xs font-bold uppercase tracking-wider"
        >
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-zinc-300 hover:text-[#fff600]">About</a>
          <a href="#transformations" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-[#fff600] font-extrabold flex items-center gap-2">
            <Flame className="w-4 h-4 text-[#fff600]" /> Real Transformations
          </a>
          <a href="#equipment" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-zinc-300 hover:text-[#fff600]">Imported Machines</a>
          <a href="#specialties" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-zinc-300 hover:text-[#fff600]">Specialties</a>
          <a href="#core-offerings" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-zinc-300 hover:text-[#fff600]">Core Offerings</a>
          <a href="#fees" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-zinc-300 hover:text-[#fff600]">Fees Structure</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-zinc-300 hover:text-[#fff600]">Contact</a>

          <div className="pt-4 border-t border-zinc-900 flex items-center gap-3">
            {user ? (
              <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} className="btn-gold w-full text-center py-3">
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="btn-outline-gold w-1/2 text-center py-2.5">
                  Sign In
                </Link>
                <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="btn-gold w-1/2 text-center py-2.5">
                  Join Now
                </Link>
              </>
            )}
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}

export default function PublicLanding() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#fff600] selection:text-black">
      {/* Top Offer Banner */}
      <div className="bg-[#fff600] text-black py-2.5 px-4 text-center text-xs sm:text-sm font-black tracking-wide shadow-lg flex flex-wrap items-center justify-center gap-2 relative z-50">
        <Flame className="w-4 h-4 text-black animate-bounce shrink-0" />
        <span>AK FITNESS ZONE — {GYM_DETAILS.tagline}</span>
        <Link to="/student-register" className="bg-black text-[#fff600] px-3 py-1 rounded font-bold text-xs ml-2 border border-[#fff600]/40 hover:bg-zinc-900 transition flex items-center gap-1">
          <GraduationCap className="w-3.5 h-3.5" /> 🎓 CLAIM 20% STUDENT OFFER
        </Link>
      </div>

      <MainHeader />
      <AnimatedTicker />

      {/* Hero Section with Custom Background Image & Premium Glassmorphism */}
      <section className="relative py-20 lg:py-28 px-4 max-w-7xl mx-auto text-center overflow-hidden rounded-b-3xl">
        {/* Background Image Layer */}
        <div className="absolute inset-0 z-0">
          <img
            src="/hero-bg.jpg"
            alt="AK Fitness Zone Muscular Physique Background"
            className="w-full h-full object-cover object-center filter brightness-90 contrast-110"
          />
          {/* Dark Gradient Overlay for optimal readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/75 to-black/95" />
          {/* Edge Vignette */}
          <div className="absolute inset-0 bg-radial-vignette pointer-events-none opacity-80" />
          {/* Glassmorphism Frosted Backdrop */}
          <div className="absolute inset-0 backdrop-blur-[2px] bg-black/20" />
          {/* Ambient Golden Glow Accent */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-[#fff600]/10 blur-[180px] rounded-full pointer-events-none" />
        </div>

        {/* Hero Content Container */}
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-black/60 backdrop-blur-md border border-[#fff600]/40 text-[#fff600] text-xs font-bold uppercase tracking-wider mb-8 shadow-glow-gold"
          >
            <ShieldCheck className="w-4 h-4 text-[#fff600]" /> 100% Fully Imported Bio Mechanical Equipment
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-black font-heading uppercase tracking-tight text-white mb-6 leading-none drop-shadow-lg"
          >
            TURN FAT INTO FIT AT <br />
            <span className="text-gradient-gold">AK FITNESS ZONE</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-3xl mx-auto text-zinc-200 text-sm sm:text-base mb-10 leading-relaxed font-normal drop-shadow-md"
          >
            Ilayarasanendal's premier imported bio-mechanical gym. Unisex training environment, customized weight loss & weight gain routines, 1-on-1 personal coaching, and targeted diet charts starting at just <strong className="text-[#fff600] font-bold">₹999/month</strong>!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <Link to="/register" className="btn-gold text-sm py-4 px-9 shadow-glow-gold">
              <span>Join AK Fitness Zone</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/student-register" className="btn-outline-gold text-sm py-4 px-9 backdrop-blur-md bg-black/40 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#fff600]" />
              <span>Claim Student Offer</span>
            </Link>
          </motion.div>

          {/* Quick Highlights Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto glass-panel p-6 rounded-3xl border border-zinc-800/80 bg-black/60 backdrop-blur-xl shadow-2xl"
          >
            <div className="text-center p-3">
              <h3 className="text-2xl sm:text-3xl font-black text-[#fff600] font-heading">100%</h3>
              <p className="text-[11px] text-zinc-300 font-semibold uppercase tracking-wider mt-1">Imported Equipment</p>
            </div>
            <div className="text-center p-3 border-l border-zinc-800">
              <h3 className="text-2xl sm:text-3xl font-black text-[#fff600] font-heading">UNISEX</h3>
              <p className="text-[11px] text-zinc-300 font-semibold uppercase tracking-wider mt-1">Inclusive Training</p>
            </div>
            <div className="text-center p-3 border-l border-zinc-800">
              <h3 className="text-2xl sm:text-3xl font-black text-[#fff600] font-heading">1-ON-1</h3>
              <p className="text-[11px] text-zinc-300 font-semibold uppercase tracking-wider mt-1">Personal Coaching</p>
            </div>
            <div className="text-center p-3 border-l border-zinc-800">
              <h3 className="text-2xl sm:text-3xl font-black text-[#fff600] font-heading">₹999/mo</h3>
              <p className="text-[11px] text-zinc-300 font-semibold uppercase tracking-wider mt-1">Starting Fee</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Sections */}
      <About />
      <Transformations />
      <EquipmentGallery />
      <Specialties />
      <CoreOfferings />
      <PricingPlans />
      <BmiCalculator />
      <Faq />
      <Contact />
      <Footer />
    </div>
  );
}
