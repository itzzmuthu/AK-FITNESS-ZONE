import React from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, TrendingUp, HeartPulse, ShieldAlert, Award } from 'lucide-react';

export default function Specialties() {
  const list = [
    {
      title: "UNISEX WEIGHT TRAINING",
      desc: "Isolate target muscle groups with heavy duty imported bio-mechanical plate loaded & selectorized pin machines designed for male & female lifters.",
      icon: Dumbbell,
    },
    {
      title: "WEIGHT LOSS & WEIGHT GAIN",
      desc: "Scientific calorie deficits & surpluses combined with progressive overload tracking for guaranteed body composition transformation.",
      icon: TrendingUp,
    },
    {
      title: "PT PLANS (DIET & EXERCISE)",
      desc: "Personalized 1-on-1 diet chart breaking down exact macro requirements (Calories, Protein, Carbs, Fats) plus daily targeted workout routines.",
      icon: HeartPulse,
    },
    {
      title: "CARDIO & FUNCTIONAL CONDITIONING",
      desc: "High calorie burn endurance training featuring imported treadmills, spin bikes, and bodyweight HIIT stations.",
      icon: ShieldAlert,
    }
  ];

  return (
    <section id="specialties" className="py-24 px-4 max-w-7xl mx-auto relative">
      <div className="text-center mb-16">
        <span className="text-[#fff600] font-bold text-xs uppercase tracking-widest bg-[#fff600]/10 border border-[#fff600]/30 py-2 px-5 rounded-full shadow-glow-soft">
          OUR SPECIALTIES
        </span>
        <h2 className="text-3xl sm:text-5xl font-black font-heading uppercase text-white mt-4">
          WHAT WE <span className="text-gradient-gold">EXCEL AT</span>
        </h2>
        <p className="text-zinc-400 max-w-xl mx-auto text-sm mt-3">
          Specialized unisex programs tailored specifically for weight lifters, athletes, and fitness enthusiasts in Ilayarasanendal.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {list.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-panel p-8 rounded-3xl border border-zinc-800 hover:border-[#fff600]/60 transition duration-300 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#fff600] flex items-center justify-center shadow-glow-gold mb-6 group-hover:scale-110 transition-transform">
                <Icon className="w-7 h-7 text-black font-bold" />
              </div>
              <h3 className="text-xl font-bold text-white font-heading mb-2 group-hover:text-[#fff600] transition-colors">{item.title}</h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
