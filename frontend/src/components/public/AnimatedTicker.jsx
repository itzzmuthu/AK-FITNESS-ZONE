import React from 'react';
import { Flame, Sparkles, Award, Zap } from 'lucide-react';

export default function AnimatedTicker() {
  const items = [
    "🏋️ AK FITNESS ZONE: TURN FAT INTO FIT",
    "⚙️ FULLY IMPORTED BIO MECHANICAL EQUIPMENT",
    "🎓 SCHOOL STUDENTS GET 20% DISCOUNT",
    "💪 PERSONAL TRAINER & CUSTOM DIET PLANS AVAILABLE",
    "⏰ TIMINGS: 5-10 AM & 4-9 PM (SUN 5-10 AM ONLY)",
    "📍 MAIN ROAD, ILAYARASANENDAL (NEAR SBI ATM)",
  ];

  return (
    <div className="bg-black border-y border-zinc-900 py-3 overflow-hidden select-none">
      <div className="flex w-max animate-marquee space-x-8 font-bold text-xs sm:text-sm tracking-wider uppercase text-zinc-100">
        {[...items, ...items].map((text, idx) => (
          <div key={idx} className="flex items-center gap-3 whitespace-nowrap">
            <Sparkles className="w-4 h-4 text-[#fff600] shrink-0" />
            <span>{text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
