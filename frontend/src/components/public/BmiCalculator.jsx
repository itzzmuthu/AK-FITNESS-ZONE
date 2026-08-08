import React, { useState } from 'react';
import { Calculator, Sparkles, Dumbbell, ArrowRight } from 'lucide-react';

export default function BmiCalculator() {
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(70);

  const heightInMeters = height / 100;
  const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);

  let category = 'Normal Weight';
  let color = 'text-emerald-400';
  let advice = 'Great job! Maintain your physique with our imported bio-mechanical weight training.';

  if (bmi < 18.5) {
    category = 'Underweight';
    color = 'text-[#fff600]';
    advice = 'Recommendation: AK Fitness Zone Weight Gain & High Protein PT Plan.';
  } else if (bmi >= 25 && bmi < 29.9) {
    category = 'Overweight';
    color = 'text-orange-400';
    advice = 'Recommendation: AK Fitness Zone Weight Loss & Cardio Sculpting Program.';
  } else if (bmi >= 30) {
    category = 'Obese';
    color = 'text-[#fff600]';
    advice = 'Recommendation: Intensive PT Plan with strict macro diet chart & cardio.';
  }

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-zinc-800 bg-gradient-to-br from-black via-zinc-950 to-black grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-xs font-bold text-[#fff600] uppercase tracking-widest bg-[#fff600]/10 border border-[#fff600]/30 py-1.5 px-4 rounded-full">
            BODY COMPOSITION
          </span>
          <h2 className="text-3xl sm:text-4xl font-black font-heading uppercase text-white mt-4">
            CALCULATE YOUR <span className="text-gradient-gold">BMI NOW</span>
          </h2>
          <p className="text-zinc-400 text-sm mt-3 leading-relaxed">
            Body Mass Index (BMI) measures body fat based on height and weight. Discover your category and let our trainers customize your training routine.
          </p>

          <div className="space-y-6 mt-8">
            <div>
              <div className="flex justify-between text-xs font-bold text-zinc-300 mb-2">
                <span>HEIGHT (CM)</span>
                <span className="text-[#fff600]">{height} cm</span>
              </div>
              <input
                type="range"
                min="120"
                max="220"
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                className="w-full h-2 bg-zinc-900 rounded-lg appearance-none cursor-pointer accent-[#fff600]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-zinc-300 mb-2">
                <span>WEIGHT (KG)</span>
                <span className="text-[#fff600]">{weight} kg</span>
              </div>
              <input
                type="range"
                min="30"
                max="150"
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="w-full h-2 bg-zinc-900 rounded-lg appearance-none cursor-pointer accent-[#fff600]"
              />
            </div>
          </div>
        </div>

        {/* Result Card */}
        <div className="glass-card p-8 rounded-2xl border border-zinc-800 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Calculator className="w-32 h-32 text-white" />
          </div>

          <span className="text-xs font-semibold text-zinc-400 uppercase tracking-widest">YOUR CALCULATED BMI</span>
          <div className="text-6xl font-black text-white my-4 font-heading">{bmi}</div>

          <div className={`text-lg font-bold ${color} mb-3 uppercase tracking-wide`}>
            {category}
          </div>

          <p className="text-xs text-zinc-300 bg-zinc-950 p-4 rounded-xl border border-zinc-800 mb-6 leading-relaxed">
            {advice}
          </p>

          <a href="#fees" className="btn-gold w-full text-xs text-center justify-center">
            Start Your Custom Plan <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
