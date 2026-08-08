import React from 'react';
import { motion } from 'framer-motion';
import { Users, TrendingUp, Dumbbell, Sparkles, HeartPulse, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CoreOfferings() {
  const offerings = [
    {
      id: 'unisex',
      title: 'UNISEX TRAINING ENVIRONMENT',
      tagline: 'Welcoming & Safe Gym Space for Men & Women',
      description: 'Experience a supportive, hygienic, state-of-the-art unisex environment. Fully equipped with bio-mechanical plate-loaded machines and dedicated personal lockers.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800',
      icon: Users,
      badge: 'Unisex Fitness Zone',
      features: [
        'Dedicated training slots for men & women',
        'State-of-the-art bio-mechanical imported machines',
        'Safe, respectful & professional atmosphere',
        'Clean changing rooms & personal lockers'
      ]
    },
    {
      id: 'body-comp',
      title: 'WEIGHT GAIN & WEIGHT LOSS PROGRAMS',
      tagline: 'Scientific Body Composition Transformation',
      description: 'Customized weight loss and muscle building protocols based on body fat %, basal metabolic rate (BMR), and progressive resistance overload.',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
      icon: TrendingUp,
      badge: 'Guaranteed Results',
      features: [
        'Fat loss & calorie deficit diet plans',
        'Lean muscle hypertrophy routines',
        'Weekly weight & BMI progress checks',
        'Supplementation & recovery advice'
      ]
    },
    {
      id: 'cardio-pt',
      title: 'CARDIO & PERSONAL COACHING',
      tagline: '1-on-1 Certified Trainer Guidance',
      description: 'Elevate your endurance with imported cardio treadmills, elliptical trainers, spin bikes, and daily 1-on-1 coaching for accelerated goals.',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=800',
      icon: HeartPulse,
      badge: '1-on-1 PT Available',
      features: [
        'High-intensity cardio & stamina building',
        '1-on-1 personal trainer supervision',
        'Customized daily diet & macro breakdown',
        'Form correction & injury prevention'
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <section id="core-offerings" className="py-24 px-4 max-w-7xl mx-auto relative overflow-hidden">
      {/* Background Yellow Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[#fff600]/10 blur-[180px] rounded-full pointer-events-none"></div>

      <div className="text-center mb-16 relative z-10">
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 text-[#fff600] font-bold text-xs uppercase tracking-widest bg-[#fff600]/10 border border-[#fff600]/30 py-2 px-5 rounded-full shadow-glow-soft"
        >
          <Sparkles className="w-4 h-4 text-[#fff600]" />
          OUR CORE OFFERINGS
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-black font-heading uppercase text-white mt-4 tracking-tight"
        >
          TRANSFORM YOUR LIFE WITH <br className="hidden sm:inline" />
          <span className="text-gradient-gold">CORE GYM PROGRAMS</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base mt-4 leading-relaxed"
        >
          Tailored unisex fitness plans designed for all fitness levels. Engineered for maximum safety, muscle activation, and real-time progressive results.
        </motion.p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10"
      >
        {offerings.map((item) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.id}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="glass-panel rounded-3xl overflow-hidden border border-zinc-800 hover:border-[#fff600]/60 shadow-xl group transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image Header with Badge */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover filter brightness-90 group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

                  <div className="absolute top-4 left-4 bg-[#fff600] text-black font-black text-[10px] uppercase tracking-wider px-3 py-1 rounded-full shadow-lg flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-black" />
                    {item.badge}
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#fff600] flex items-center justify-center shadow-glow-gold shrink-0">
                      <Icon className="w-6 h-6 text-black font-bold" />
                    </div>
                    <h3 className="text-lg font-black font-heading text-white leading-tight uppercase group-hover:text-[#fff600] transition">
                      {item.title}
                    </h3>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <p className="text-xs text-[#fff600] font-semibold mb-2 uppercase tracking-wide">
                    {item.tagline}
                  </p>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6">
                    {item.description}
                  </p>

                  <div className="space-y-2.5 border-t border-zinc-800/80 pt-4">
                    {item.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-[#fff600] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="p-6 pt-0">
                <Link
                  to="/register"
                  className="w-full btn-outline-gold text-xs py-3 rounded-xl group-hover:bg-[#fff600] group-hover:text-black group-hover:border-transparent transition-all duration-300"
                >
                  <span>Start Program</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
