import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dumbbell, ShieldCheck, Zap, Award, ChevronRight, CheckCircle2, Flame } from 'lucide-react';

const EQUIPMENTS = [
  {
    id: 'bio-legpress',
    name: 'Bio-Mechanical Leg Press 45°',
    category: 'Lower Body Isolation',
    tag: 'Imported Grade',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800',
    description: 'Precision linear bearings engineered to eliminate knee strain while maximizing quad and glute hypertrophy.',
    muscles: ['Quadriceps', 'Glutes', 'Hamstrings'],
    specs: ['45-Degree Load Incline', 'Dual Safety Catch Levers', 'Quad-Bearing Track'],
  },
  {
    id: 'bio-pulldown',
    name: 'Converging Lat Pulldown',
    category: 'Back & Upper Body',
    tag: 'Ergonomic Grip',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800',
    description: 'Converging arc movement mimics natural arm pathways for deep lat activation and scapular retraction.',
    muscles: ['Latissimus Dorsi', 'Rhomboids', 'Biceps'],
    specs: ['Independent Arm Rotation', 'Thigh Support Pads', 'Smooth Cable Pulley'],
  },
  {
    id: 'bio-smith',
    name: 'Counter-Balanced Smith Machine',
    category: 'Full Body Compound',
    tag: 'Zero-Friction',
    image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800',
    description: 'Integrated linear ball bearings provide whisper-quiet bar travel with 12 locking hook points.',
    muscles: ['Chest', 'Shoulders', 'Quads', 'Glutes'],
    specs: ['Ultra-Safe Lockouts', 'Olympic Bar Compatibility', 'Heavy-Duty Steel Frame'],
  },
  {
    id: 'bio-hack',
    name: 'Super Hack Squat Rig',
    category: 'Quad Hypertrophy',
    tag: 'Pro Series',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
    description: 'Ergonomic shoulder harness and angled footplate allow deep squat movement without lower back compression.',
    muscles: ['Quads', 'Vastus Medialis', 'Calves'],
    specs: ['Multi-Angle Foot Plate', 'Thick Lumbar Cushion', 'Quick-Release Lock'],
  },
];

export default function EquipmentGallery() {
  const [selectedEq, setSelectedEq] = useState(EQUIPMENTS[0]);

  return (
    <section id="equipment" className="py-20 px-4 max-w-7xl mx-auto relative selection:bg-[#fff600] selection:text-black">
      {/* Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#fff600]/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="text-center max-w-3xl mx-auto mb-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#fff600]/10 border border-[#fff600]/30 text-[#fff600] text-xs font-bold uppercase tracking-wider mb-4"
        >
          <Award className="w-4 h-4 text-[#fff600]" /> Imported Bio-Mechanical Showcase
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl font-black font-heading uppercase tracking-tight text-white mb-4"
        >
          WORLD-CLASS <span className="text-gradient-gold">TRAINING MACHINES</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-zinc-400 text-sm sm:text-base leading-relaxed"
        >
          We take pride in equipping AK Fitness Zone with 100% fully imported bio-mechanical machinery designed for superior biomechanics, max load safety, and rapid body transformation.
        </motion.p>
      </div>

      {/* Interactive Equipment Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Machine List Selector (5 Columns) */}
        <div className="lg:col-span-5 space-y-3">
          {EQUIPMENTS.map((eq) => {
            const isSelected = selectedEq.id === eq.id;
            return (
              <motion.div
                key={eq.id}
                whileHover={{ x: 6 }}
                onClick={() => setSelectedEq(eq)}
                className={`p-4 rounded-2xl cursor-pointer border transition-all duration-300 flex items-center justify-between ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#fff600]/20 to-yellow-500/10 border-[#fff600] shadow-glow-gold'
                    : 'glass-panel border-zinc-800 hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg ${
                      isSelected ? 'bg-[#fff600] text-black shadow-md' : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
                    }`}
                  >
                    <Dumbbell className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className={`text-sm font-black uppercase font-heading ${isSelected ? 'text-white' : 'text-zinc-300'}`}>
                      {eq.name}
                    </h3>
                    <p className="text-xs text-zinc-400 font-medium">{eq.category}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-zinc-900 text-[#fff600] border border-zinc-800">
                    {eq.tag}
                  </span>
                  <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? 'text-[#fff600] translate-x-1' : 'text-zinc-600'}`} />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Selected Equipment Display Card (7 Columns) */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedEq.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              className="glass-panel rounded-3xl border border-zinc-800 overflow-hidden shadow-2xl relative"
            >
              {/* Image Box */}
              <div className="relative h-72 sm:h-80 w-full overflow-hidden">
                <img
                  src={selectedEq.image}
                  alt={selectedEq.name}
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6 flex justify-between items-end">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-[#fff600] text-black px-2.5 py-1 rounded">
                      {selectedEq.tag}
                    </span>
                    <h3 className="text-2xl font-black font-heading uppercase text-white mt-2">
                      {selectedEq.name}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Specs & Info Body */}
              <div className="p-6 sm:p-8 space-y-6">
                <p className="text-zinc-300 text-sm leading-relaxed">
                  {selectedEq.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {/* Targeted Muscles */}
                  <div className="p-4 bg-zinc-950/80 rounded-2xl border border-zinc-800">
                    <h4 className="text-xs font-black uppercase text-[#fff600] tracking-wider mb-2 flex items-center gap-1.5">
                      <Flame className="w-3.5 h-3.5 text-[#fff600]" /> Primary Muscle Groups
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedEq.muscles.map((m) => (
                        <span key={m} className="text-xs px-2.5 py-1 bg-zinc-900 text-zinc-200 rounded-lg border border-zinc-800 font-medium">
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Engineering Features */}
                  <div className="p-4 bg-zinc-950/80 rounded-2xl border border-zinc-800">
                    <h4 className="text-xs font-black uppercase text-[#fff600] tracking-wider mb-2 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#fff600]" /> Mechanical Features
                    </h4>
                    <ul className="space-y-1">
                      {selectedEq.specs.map((s) => (
                        <li key={s} className="text-xs text-zinc-300 flex items-center gap-1.5 font-medium">
                          <CheckCircle2 className="w-3 h-3 text-[#fff600] shrink-0" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
