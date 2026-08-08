import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: "What are the exact gym timings for AK FITNESS ZONE?",
      a: "Our gym is open Monday through Saturday in two sessions: Morning 5:00 AM to 10:00 AM and Evening 4:00 PM to 9:00 PM. On Sundays, we are open during the morning session only (5:00 AM to 10:00 AM)."
    },
    {
      q: "How do school students claim the 20% discount?",
      a: "School students can bring a valid physical or digital school ID card during registration. The 20% discount is applied directly to any monthly or multi-month plan!"
    },
    {
      q: "What makes imported bio-mechanical equipment better?",
      a: "Imported bio-mechanical machinery matches human muscle origin and insertion angles, minimizing joint strain and delivering smooth resistance across the entire range of motion."
    },
    {
      q: "What is included in Personal Training (PT) Plans?",
      a: "PT Plans include 1-on-1 daily trainer supervision, customized workout routines, body measurements, macro nutrient diet breakdowns (Protein, Carbs, Fats), and progress graphs."
    },
    {
      q: "Where is AK FITNESS ZONE located in Ilayarasanendal?",
      a: "We are located at 6/585, Main Road, Ilayarasanendal (Near SBI ATM). You can also search for AK_FITNESS_ZONE_ILASAI on Instagram!"
    }
  ];

  return (
    <section className="py-24 px-4 max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-[#fff600] font-bold text-xs uppercase tracking-widest bg-[#fff600]/10 border border-[#fff600]/30 py-1.5 px-4 rounded-full">
          FREQUENTLY ASKED QUESTIONS
        </span>
        <h2 className="text-3xl sm:text-4xl font-black font-heading uppercase text-white mt-4">
          EVERYTHING YOU <span className="text-gradient-gold">NEED TO KNOW</span>
        </h2>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div
            key={idx}
            className="glass-panel rounded-2xl border border-zinc-800 overflow-hidden transition"
          >
            <button
              onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
              className="w-full p-6 text-left flex items-center justify-between font-bold text-sm sm:text-base text-white hover:text-[#fff600] transition"
            >
              <span className="flex items-center gap-3">
                <HelpCircle className="w-5 h-5 text-[#fff600] shrink-0" />
                {faq.q}
              </span>
              <ChevronDown className={`w-5 h-5 text-zinc-400 transition-transform duration-300 ${openIndex === idx ? 'rotate-180 text-[#fff600]' : ''}`} />
            </button>

            {openIndex === idx && (
              <div className="px-6 pb-6 text-xs sm:text-sm text-zinc-400 leading-relaxed border-t border-zinc-800/50 pt-4">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
