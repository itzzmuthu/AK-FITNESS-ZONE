import React, { useState, useEffect } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { useAuth } from '../contexts/AuthContext';
import API from '../services/api';
import { QRCodeSVG } from 'qrcode.react';
import {
  Dumbbell,
  Utensils,
  TrendingUp,
  QrCode,
  CheckCircle,
  Calendar,
  Zap,
  Flame,
  Award,
  Plus,
  GraduationCap
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function MemberDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Form for progress logging
  const [weight, setWeight] = useState(72);
  const [height, setHeight] = useState(175);
  const [chest, setChest] = useState(102);
  const [waist, setWaist] = useState(82);

  const fetchSummary = async () => {
    try {
      const res = await API.get('/member/summary');
      if (res.data.success) {
        setData(res.data);
      }
    } catch (err) {
      console.error('Error fetching member summary:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  const handleAddProgress = async (e) => {
    e.preventDefault();
    try {
      await API.post('/member/progress', {
        weight_kg: Number(weight),
        height_cm: Number(height),
        chest_cm: Number(chest),
        waist_cm: Number(waist),
      });
      alert('Progress log saved successfully!');
      fetchSummary();
    } catch (err) {
      alert('Failed to save log.');
    }
  };

  const chartData = (data?.progressHistory || []).map((log, idx) => ({
    date: log.log_date ? new Date(log.log_date).toLocaleDateString() : `Log #${idx + 1}`,
    Weight: parseFloat(log.weight_kg) || 70,
    BMI: parseFloat(log.bmi) || 22.5,
  })).reverse();

  if (chartData.length === 0) {
    chartData.push(
      { date: 'Week 1', Weight: 75, BMI: 24.5 },
      { date: 'Week 2', Weight: 74, BMI: 24.1 },
      { date: 'Week 3', Weight: 73, BMI: 23.8 },
      { date: 'Week 4', Weight: 71.5, BMI: 23.3 }
    );
  }

  return (
    <DashboardLayout>
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 glass-panel p-6 rounded-3xl border border-zinc-800 bg-gradient-to-r from-zinc-900 via-zinc-950 to-zinc-900">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="text-[10px] font-bold text-yellow-500 uppercase tracking-widest bg-yellow-500/10 px-3 py-1 rounded-full border border-yellow-500/20">
              MEMBER PORTAL
            </span>
            {(user?.is_student || user?.student_id_card) && (
              <span className="text-[10px] font-bold text-[#fff600] uppercase tracking-widest bg-[#fff600]/15 px-3 py-1 rounded-full border border-[#fff600]/40 flex items-center gap-1 shadow-glow-soft">
                <GraduationCap className="w-3.5 h-3.5" /> STUDENT OFFER VERIFIED (20% OFF)
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-4xl font-black font-heading text-white mt-1">
            WELCOME BACK, <span className="text-gradient-gold">{user?.name}</span>
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            AK FITNESS ZONE — Fully Imported Bio Mechanical Facility {user?.institution_name ? `• ${user.institution_name}` : ''}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="glass-card px-4 py-2 rounded-2xl border border-zinc-800 text-right">
            <span className="text-[10px] text-zinc-400 uppercase font-bold block">MEMBERSHIP PLAN</span>
            <span className="text-xs font-bold text-emerald-400">
              {data?.profile?.plan_name || '6 Months Half-Yearly (ACTIVE)'}
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: QR Pass & Attendance */}
        <div className="space-y-6">
          {/* Digital Pass Card */}
          <div className="glass-card p-6 rounded-3xl border border-yellow-500/40 relative overflow-hidden bg-gradient-to-b from-yellow-950/30 to-zinc-950 text-center">
            <span className="text-xs font-bold text-yellow-400 uppercase tracking-wider block mb-2">
              DAILY DIGITAL QR PASS
            </span>
            <p className="text-xs text-zinc-400 mb-4">Scan at gym kiosk for automated attendance</p>

            <div className="bg-white p-4 rounded-2xl inline-block shadow-2xl border-4 border-yellow-600 mb-4">
              <QRCodeSVG
                value={`AK_FITNESS_ZONE_MEMBER_${user?.id}_${new Date().toISOString().slice(0, 10)}`}
                size={160}
                level="H"
              />
            </div>

            <div className="flex justify-center items-center gap-4 text-xs font-bold text-zinc-300">
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>Attendance Count: {data?.totalAttendance || 18} Days</span>
              </div>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-card p-4 rounded-2xl border border-zinc-800">
              <Flame className="w-6 h-6 text-yellow-500 mb-1" />
              <span className="text-[10px] font-bold text-zinc-400 uppercase">Target Calories</span>
              <p className="text-lg font-black text-white">2,400 kcal</p>
            </div>
            <div className="glass-card p-4 rounded-2xl border border-zinc-800">
              <Dumbbell className="w-6 h-6 text-yellow-500 mb-1" />
              <span className="text-[10px] font-bold text-zinc-400 uppercase">Current Routine</span>
              <p className="text-lg font-black text-white">Hypertrophy</p>
            </div>
          </div>
        </div>

        {/* Middle & Right Column: Workout, Diet & Progress */}
        <div className="lg:col-span-2 space-y-6">
          {/* Workout & Diet Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Workout Routine Card */}
            <div className="glass-card p-6 rounded-3xl border border-zinc-800">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Dumbbell className="w-5 h-5 text-yellow-500" />
                  <h3 className="text-base font-bold text-white font-heading">TODAY'S WORKOUT PLAN</h3>
                </div>
                <span className="text-[10px] bg-yellow-600/20 text-yellow-400 px-2 py-0.5 rounded font-bold uppercase">Chest & Triceps</span>
              </div>

              <div className="space-y-3 text-xs">
                {[
                  { name: "Imported Incline Chest Press", sets: "4 Sets x 10 Reps" },
                  { name: "Bio-Mechanical Pec Fly Machine", sets: "3 Sets x 12 Reps" },
                  { name: "Barbell Flat Bench Press", sets: "4 Sets x 8 Reps" },
                  { name: "Cable Tricep Rope Pushdowns", sets: "4 Sets x 15 Reps" }
                ].map((ex, i) => (
                  <div key={i} className="flex justify-between items-center bg-zinc-900/80 p-2.5 rounded-xl border border-zinc-800">
                    <span className="font-semibold text-zinc-200">{ex.name}</span>
                    <span className="text-yellow-400 font-bold">{ex.sets}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Diet Plan Card */}
            <div className="glass-card p-6 rounded-3xl border border-zinc-800">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Utensils className="w-5 h-5 text-yellow-500" />
                  <h3 className="text-base font-bold text-white font-heading">NUTRITION & MACROS</h3>
                </div>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded font-bold uppercase">High Protein</span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center mb-4">
                <div className="bg-zinc-900 p-2 rounded-xl border border-zinc-800">
                  <span className="text-[10px] text-zinc-400 block font-semibold">PROTEIN</span>
                  <span className="text-sm font-bold text-yellow-400">160g</span>
                </div>
                <div className="bg-zinc-900 p-2 rounded-xl border border-zinc-800">
                  <span className="text-[10px] text-zinc-400 block font-semibold">CARBS</span>
                  <span className="text-sm font-bold text-amber-400">220g</span>
                </div>
                <div className="bg-zinc-900 p-2 rounded-xl border border-zinc-800">
                  <span className="text-[10px] text-zinc-400 block font-semibold">FATS</span>
                  <span className="text-sm font-bold text-emerald-400">55g</span>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="bg-zinc-900/80 p-2 rounded-lg border border-zinc-800 flex justify-between">
                  <span className="text-zinc-300">Breakfast</span>
                  <span className="text-zinc-400">6 Egg Whites + Oatmeal</span>
                </div>
                <div className="bg-zinc-900/80 p-2 rounded-lg border border-zinc-800 flex justify-between">
                  <span className="text-zinc-300">Lunch</span>
                  <span className="text-zinc-400">200g Grilled Chicken + Rice</span>
                </div>
                <div className="bg-zinc-900/80 p-2 rounded-lg border border-zinc-800 flex justify-between">
                  <span className="text-zinc-300">Dinner</span>
                  <span className="text-zinc-400">Paneer / Fish + Salad</span>
                </div>
              </div>
            </div>
          </div>

          {/* Progress Chart & Log Form */}
          <div className="glass-panel p-6 rounded-3xl border border-zinc-800">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-white font-heading">BODY WEIGHT & BMI PROGRESS</h3>
                <p className="text-xs text-zinc-400">Track your transformation journey over time</p>
              </div>
            </div>

            {/* Recharts Line Chart */}
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <XAxis dataKey="date" stroke="#71717a" fontSize={11} />
                  <YAxis stroke="#71717a" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '12px', fontSize: '12px' }} />
                  <Line type="monotone" dataKey="Weight" stroke="#fff600" strokeWidth={3} dot={{ fill: '#fff600' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Add Log Form */}
            <form onSubmit={handleAddProgress} className="mt-6 pt-6 border-t border-zinc-800 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="text-[10px] font-bold text-zinc-400 uppercase">Weight (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2 px-3 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-zinc-400 uppercase">Height (cm)</label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2 px-3 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-zinc-400 uppercase">Chest (cm)</label>
                <input
                  type="number"
                  value={chest}
                  onChange={(e) => setChest(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2 px-3 text-xs text-white"
                />
              </div>
              <div className="flex items-end">
                <button type="submit" className="btn-gold w-full text-xs py-2">
                  <Plus className="w-3.5 h-3.5" /> Log Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
