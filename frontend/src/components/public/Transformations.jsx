import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Trophy, Calendar, Sparkles, ZoomIn, X, Instagram, CheckCircle2, ArrowRight } from 'lucide-react';
import { getTransformations } from '../../services/transformationService';

export default function Transformations() {
  const [transformations, setTransformations] = useState([
    {
      id: 1,
      title: 'Real-Time Body Sculpting Transformation',
      member_name: 'Ramesh Kumar',
      weight_loss_kg: '18 kg Fat Loss',
      time_frame: '6 Months',
      description: 'Achieved dramatic waist reduction, belly fat loss, and core muscle toning with AK Fitness Zone imported bio-mechanical machinery & customized high-protein nutrition plan.',
      image_url: '/transformation-1.jpg',
      is_featured: true
    }
  ]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadTransformations() {
      setLoading(true);
      try {
        const res = await getTransformations();
        if (res.success && res.data && res.data.length > 0) {
          setTransformations(res.data);
        }
      } catch (err) {
        console.error('Failed to load transformations:', err);
      } finally {
        setLoading(false);
      }
    }
    loadTransformations();
  }, []);

  return (
    <section id="transformations" className="py-20 px-4 bg-black relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#fff600]/10 blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-red-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#fff600]/15 border border-[#fff600]/40 text-[#fff600] text-xs font-bold uppercase tracking-wider mb-4 shadow-glow-gold"
          >
            <Flame className="w-4 h-4 text-[#fff600] animate-pulse" /> REAL RESULTS FROM REAL MEMBERS
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black font-heading text-white uppercase tracking-tight"
          >
            REAL TIME <span className="text-gradient-gold">TRANSFORMATIONS</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 text-sm sm:text-base max-w-2xl mx-auto mt-4 leading-relaxed"
          >
            Witness the incredible body transformations powered by <strong className="text-white">AK FITNESS ZONE</strong>'s imported bio-mechanical machinery, customized weight-loss protocols & 1-on-1 coaching.
          </motion.p>
        </div>

        {/* Transformations Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {transformations.map((item, index) => (
            <motion.div
              key={item.id || index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel rounded-3xl border border-zinc-800/90 overflow-hidden group hover:border-[#fff600]/60 transition-all duration-300 shadow-2xl bg-zinc-950/80 flex flex-col justify-between"
            >
              {/* Image Container with Interactive Zoom Overlay */}
              <div className="relative overflow-hidden aspect-[4/3] bg-zinc-900 cursor-pointer" onClick={() => setSelectedImage(item)}>
                <img
                  src={item.image_url}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.target.src = '/transformation-1.jpg';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />

                {/* Badges on Image */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#fff600] text-black text-xs font-black uppercase tracking-wider shadow-lg flex items-center gap-1">
                    <Trophy className="w-3.5 h-3.5 fill-black" /> {item.weight_loss_kg || 'Result Achieved'}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-zinc-700 text-zinc-300 text-xs font-bold flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#fff600]" /> {item.time_frame || '6 Months'}
                  </span>
                </div>

                {/* Hover Click to Enlarge Badge */}
                <div className="absolute inset-0 bg-black/40 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-4 py-2 rounded-full bg-black/80 border border-[#fff600] text-[#fff600] text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-glow-gold">
                    <ZoomIn className="w-4 h-4" /> View Full Image
                  </span>
                </div>
              </div>

              {/* Card Details */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-black text-white group-hover:text-[#fff600] transition-colors line-clamp-1">
                      {item.member_name}
                    </h3>
                    <span className="text-[10px] uppercase font-bold text-[#fff600] px-2 py-0.5 rounded bg-[#fff600]/10 border border-[#fff600]/30">
                      Verified Member
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-zinc-300 mb-3 tracking-wide">{item.title}</h4>
                  <p className="text-xs text-zinc-400 line-clamp-3 leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                {/* Social Verification Footer */}
                <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between">
                  <a
                    href="https://instagram.com/ak_fitness_zone_ilasai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-[#fff600] font-semibold transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-pink-500" />
                    <span>@ak_fitness_zone_ilasai</span>
                  </a>
                  <button
                    onClick={() => setSelectedImage(item)}
                    className="text-xs font-bold text-[#fff600] flex items-center gap-1 hover:underline"
                  >
                    Details <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Callout Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 glass-panel rounded-3xl p-8 border border-zinc-800 bg-gradient-to-r from-zinc-950 via-black to-zinc-950 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#fff600]/10 blur-[100px] rounded-full pointer-events-none" />
          <h3 className="text-2xl sm:text-3xl font-black text-white font-heading uppercase mb-3">
            READY TO WRITE YOUR OWN <span className="text-gradient-gold">SUCCESS STORY?</span>
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-xl mx-auto mb-6">
            Join AK FITNESS ZONE today & start your personalized bio-mechanical training program with expert diet chart guidance.
          </p>
          <a
            href="/register"
            className="btn-gold inline-flex items-center gap-2 py-3.5 px-8 text-xs sm:text-sm shadow-glow-gold"
          >
            <Sparkles className="w-4 h-4" /> Start Your Transformation Now
          </a>
        </motion.div>
      </div>

      {/* Image Preview Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-4xl w-full bg-zinc-950 rounded-3xl border border-zinc-800 overflow-hidden relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/80 border border-zinc-700 text-white flex items-center justify-center hover:bg-[#fff600] hover:text-black transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-2 sm:p-4 bg-black flex justify-center max-h-[75vh] overflow-hidden">
                <img
                  src={selectedImage.image_url}
                  alt={selectedImage.title}
                  className="max-h-[70vh] w-auto object-contain rounded-2xl border border-zinc-800"
                  onError={(e) => {
                    e.target.src = '/transformation-1.jpg';
                  }}
                />
              </div>

              <div className="p-6 bg-zinc-950 border-t border-zinc-900">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                  <h3 className="text-xl font-black text-white">{selectedImage.member_name} — {selectedImage.title}</h3>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#fff600] text-black font-extrabold text-xs">
                      {selectedImage.weight_loss_kg}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold text-xs">
                      {selectedImage.time_frame}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">{selectedImage.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
