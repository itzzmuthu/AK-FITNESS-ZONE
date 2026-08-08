import React from 'react';
import { GYM_DETAILS } from '../../utils/constants';
import { ShieldCheck, Dumbbell, Zap, Users } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 px-4 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Visual Collage */}
        <div className="relative">
          <div className="absolute inset-0 bg-[#fff600]/10 blur-[100px] rounded-full pointer-events-none"></div>
          <div className="relative rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl glass-card">
            <img
              src="/about-gym.jpg"
              alt="AK FITNESS ZONE Imported Equipment Floor"
              className="w-full h-[400px] sm:h-[480px] object-cover filter brightness-95 hover:scale-105 transition-all duration-700"
            />
            <div className="absolute bottom-6 left-6 right-6 glass-panel p-4 rounded-2xl border border-white/10 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-[#fff600] font-bold tracking-widest uppercase">EQUIPMENT STANDARD</span>
                <p className="text-sm font-bold text-white">100% Imported Bio-Mechanical Line</p>
              </div>
              <ShieldCheck className="w-8 h-8 text-[#fff600]" />
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div>
          <span className="text-[#fff600] font-bold text-xs uppercase tracking-widest bg-[#fff600]/10 border border-[#fff600]/30 py-1.5 px-4 rounded-full">
            ABOUT AK FITNESS ZONE
          </span>
          <h2 className="text-3xl sm:text-5xl font-black font-heading uppercase text-white mt-4 leading-tight">
            ILAYARASANENDAL'S MOST ADVANCED <span className="text-gradient-gold">FITNESS HUB</span>
          </h2>
          
          <p className="text-zinc-400 text-sm sm:text-base mt-4 leading-relaxed">
            At <strong className="text-white">AK FITNESS ZONE</strong>, we believe superior biomechanics deliver superior muscle activation and injury-free transformation. Our facility features fully imported bio-mechanical machines engineered for optimal force curves and maximum gains.
          </p>

          {/* Key Pillars Grid */}
          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="glass-card p-4 rounded-2xl border border-zinc-800">
              <Dumbbell className="w-6 h-6 text-[#fff600] mb-2" />
              <h4 className="text-sm font-bold text-white">Bio-Mechanical</h4>
              <p className="text-xs text-zinc-400">Ergonomic smooth resistance line</p>
            </div>
            <div className="glass-card p-4 rounded-2xl border border-zinc-800">
              <Zap className="w-6 h-6 text-[#fff600] mb-2" />
              <h4 className="text-sm font-bold text-white">Custom PT Plans</h4>
              <p className="text-xs text-zinc-400">Targeted nutrition & exercise</p>
            </div>
            <div className="glass-card p-4 rounded-2xl border border-zinc-800">
              <Users className="w-6 h-6 text-[#fff600] mb-2" />
              <h4 className="text-sm font-bold text-white">Certified Coaching</h4>
              <p className="text-xs text-zinc-400">Dedicated trainer assistance</p>
            </div>
            <div className="glass-card p-4 rounded-2xl border border-zinc-800">
              <ShieldCheck className="w-6 h-6 text-[#fff600] mb-2" />
              <h4 className="text-sm font-bold text-white">Flexible Timings</h4>
              <p className="text-xs text-zinc-400">Morning & Evening slots</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
