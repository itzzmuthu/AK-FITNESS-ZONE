import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { Dumbbell, User, Mail, Lock, Phone, ArrowRight, AlertCircle, GraduationCap } from 'lucide-react';
import { GYM_DETAILS } from '../utils/constants';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: 'MEMBER',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await register(formData);
      if (res.user.role === 'ADMIN') navigate('/admin');
      else if (res.user.role === 'TRAINER') navigate('/trainer');
      else navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please check inputs.');
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden selection:bg-[#fff600] selection:text-black">
      {/* Background Glow */}
      <div className="absolute top-1/4 right-1/2 translate-x-1/2 w-[500px] h-[500px] bg-[#fff600]/10 blur-[160px] rounded-full pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-lg"
      >
        {/* Header Branding */}
        <div className="text-center mb-6">
          <Link to="/" className="inline-flex items-center gap-4 mb-3 group">
            <motion.div
              whileHover={{ rotate: 3, scale: 1.08 }}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-zinc-950 p-1 flex items-center justify-center border-2 border-[#fff600] shadow-[0_0_25px_rgba(255,246,0,0.45)] overflow-hidden shrink-0 transition-transform cursor-pointer"
            >
              <img src="/ak-logo.png" alt="AK FITNESS ZONE Logo" className="w-full h-full object-cover rounded-full" />
            </motion.div>
            <div className="text-left">
              <h1 className="text-2xl sm:text-3xl font-black font-heading tracking-wider text-white group-hover:text-[#fff600] transition-colors">
                AK <span className="text-gradient-gold">FITNESS ZONE</span>
              </h1>
              <p className="text-[10px] text-[#fff600] font-bold tracking-widest uppercase">
                {GYM_DETAILS.subtitle}
              </p>
            </div>
          </Link>
          <h2 className="text-xl font-bold text-white mt-2">Join the Fitness Revolution</h2>
          <p className="text-zinc-400 text-xs mt-1">Create your profile to start unisex bio-mechanical fitness training</p>
        </div>

        {/* Student Special Banner */}
        <Link
          to="/student-register"
          className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-[#fff600]/20 via-[#fff600]/10 to-transparent border border-[#fff600]/40 flex items-center justify-between gap-3 text-white hover:border-[#fff600] transition group shadow-glow-soft block"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#fff600]/20 border border-[#fff600]/40 flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5 text-[#fff600]" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-[#fff600] tracking-wider uppercase block">STUDENT DISCOUNT</span>
              <h4 className="text-xs font-bold text-white">School or College Student? Claim 25% OFF!</h4>
            </div>
          </div>
          <span className="text-[11px] font-bold text-[#fff600] group-hover:underline whitespace-nowrap">
            Claim Offer →
          </span>
        </Link>

        {/* Register Card */}
        <div className="glass-panel p-8 rounded-3xl border border-zinc-800 shadow-2xl">
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-4 p-3 bg-[#fff600]/10 border border-[#fff600]/30 rounded-xl flex items-center gap-2 text-[#fff600] text-xs font-medium"
            >
              <AlertCircle className="w-4 h-4 shrink-0 text-[#fff600]" />
              <span>{error}</span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3.5 top-3.5 text-zinc-500" />
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Ramesh Kumar"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-[#fff600] transition"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-3.5 text-zinc-500" />
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="ramesh@gmail.com"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-[#fff600] transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Phone Number</label>
                <div className="relative">
                  <Phone className="w-4 h-4 absolute left-3.5 top-3.5 text-zinc-500" />
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 99447 88047"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-[#fff600] transition"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1">Create Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-3.5 text-zinc-500" />
                <input
                  type="password"
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="At least 6 characters"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-[#fff600] transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1">Select User Role</label>
              <div className="grid grid-cols-3 gap-2 p-1 bg-zinc-950 rounded-xl border border-zinc-800">
                {['MEMBER', 'TRAINER', 'ADMIN'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setFormData({ ...formData, role: r })}
                    className={`py-2 text-xs font-bold rounded-lg uppercase tracking-wider transition ${formData.role === r
                      ? 'bg-[#fff600] text-black shadow-md'
                      : 'text-zinc-400 hover:text-white'
                      }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full btn-gold mt-4 py-3 shadow-glow-gold"
            >
              {loading ? 'Creating Account...' : 'Complete Registration'} <ArrowRight className="w-4 h-4" />
            </motion.button>
          </form>

          <p className="text-center text-xs text-zinc-400 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-[#fff600] font-bold hover:underline">
              Sign In Here
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
