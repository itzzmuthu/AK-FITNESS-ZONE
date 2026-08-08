import React from 'react';
import { GYM_DETAILS } from '../../utils/constants';
import { Dumbbell, Phone, MapPin, Instagram, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-zinc-900 text-zinc-400 py-16 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        {/* Brand Column */}
        <div className="md:col-span-2 space-y-4">
          <Link to="/" className="flex items-center gap-4 group">
            <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full bg-zinc-950 p-1 flex items-center justify-center border-2 border-[#fff600] shadow-[0_0_20px_rgba(255,246,0,0.4)] overflow-hidden shrink-0 transition-transform group-hover:scale-105">
              <img src="/ak-logo.png" alt="AK FITNESS ZONE Logo" className="w-full h-full object-cover rounded-full" />
            </div>
            <div>
              <h3 className="text-xl font-black font-heading text-white group-hover:text-[#fff600] transition-colors">AK <span className="text-[#fff600]">FITNESS ZONE</span></h3>
              <p className="text-[9px] text-zinc-400 uppercase tracking-widest">{GYM_DETAILS.subtitle}</p>
            </div>
          </Link>
          <p className="text-xs text-zinc-400 max-w-sm leading-relaxed">
            {GYM_DETAILS.tagline} — Ilayarasanendal's top imported bio-mechanical fitness center. Weight training, custom PT plans, weight gain & loss programs.
          </p>
          <div className="text-xs font-semibold text-[#fff600]">
            {GYM_DETAILS.address}
          </div>
        </div>

        {/* Quick Links in CRT Order */}
        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Quick Navigation</h4>
          <ul className="space-y-2 text-xs">
            <li><a href="#about" className="hover:text-[#fff600] transition">About Gym</a></li>
            <li><a href="#specialties" className="hover:text-[#fff600] transition">Specialties & PT</a></li>
            <li><a href="#core-offerings" className="hover:text-[#fff600] transition">Core Offerings</a></li>
            <li><a href="#fees" className="hover:text-[#fff600] transition">Fee Structure (₹999/mo)</a></li>
            <li><a href="#contact" className="hover:text-[#fff600] transition">Location & Contact</a></li>
            <li><Link to="/login" className="hover:text-[#fff600] transition">Member Portal Login</Link></li>
          </ul>
        </div>

        {/* Timings & Social */}
        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Gym Timings</h4>
          <p className="text-xs text-zinc-300 mb-1 font-semibold">{GYM_DETAILS.timings.weekdays}</p>
          <p className="text-xs text-[#fff600] font-bold mb-4">{GYM_DETAILS.timings.sunday}</p>
          
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">Connect With Us</h4>
          <a
            href={GYM_DETAILS.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs text-zinc-300 hover:text-[#fff600] bg-zinc-950 border border-zinc-800 px-3 py-1.5 rounded-lg transition"
          >
            <Instagram className="w-4 h-4 text-[#fff600]" /> {GYM_DETAILS.instagram}
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
        <p>© 2026 AK FITNESS ZONE. All Rights Reserved.</p>
        <p className="flex items-center gap-1">
          Designed with <Heart className="w-3.5 h-3.5 text-[#fff600] fill-[#fff600]" /> for AK FITNESS ZONE
        </p>
      </div>
    </footer>
  );
}
