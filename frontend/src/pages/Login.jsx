import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { Lock, Mail, Phone, KeyRound, ArrowRight, AlertCircle } from 'lucide-react';
import { GYM_DETAILS } from '../utils/constants';

export default function Login() {
  const navigate = useNavigate();
  const { login, sendOtp, verifyOtp } = useAuth();

  const [activeTab, setActiveTab] = useState('password'); // 'password' | 'otp'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [otpMessage, setOtpMessage] = useState('');

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await login(email, password);
      if (res.user.role === 'ADMIN') navigate('/admin');
      else if (res.user.role === 'TRAINER') navigate('/trainer');
      else navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await sendOtp(phone);
      setOtpSent(true);
      setOtpMessage(res.message);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await verifyOtp(phone, otp);
      if (res.user.role === 'ADMIN') navigate('/admin');
      else if (res.user.role === 'TRAINER') navigate('/trainer');
      else navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid or expired OTP.');
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden selection:bg-[#fff600] selection:text-black">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#fff600]/10 blur-[160px] rounded-full pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        {/* Header Branding */}
        <div className="text-center mb-8">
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
          <p className="text-zinc-400 text-sm">Access your imported workout portal & admin control center</p>
        </div>

        {/* Form Card */}
        <div className="glass-panel p-8 rounded-3xl border border-zinc-800 shadow-2xl relative">

          {/* Tab Selector */}
          <div className="grid grid-cols-2 p-1 bg-zinc-950 rounded-xl mb-6 border border-zinc-800">
            <button
              onClick={() => { setActiveTab('password'); setError(''); }}
              className={`py-2 text-xs font-bold rounded-lg transition-all ${activeTab === 'password'
                ? 'bg-[#fff600] text-black shadow-md'
                : 'text-zinc-400 hover:text-white'
                }`}
            >
              Password Login
            </button>
            <button
              onClick={() => { setActiveTab('otp'); setError(''); }}
              className={`py-2 text-xs font-bold rounded-lg transition-all ${activeTab === 'otp'
                ? 'bg-[#fff600] text-black shadow-md'
                : 'text-zinc-400 hover:text-white'
                }`}
            >
              OTP Login
            </button>
          </div>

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

          {activeTab === 'password' ? (
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-3.5 text-zinc-500" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-[#fff600] transition"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-xs font-semibold text-zinc-300">Password</label>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-3.5 text-zinc-500" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-[#fff600] transition"
                  />
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full btn-gold mt-2 py-3 shadow-glow-gold"
              >
                {loading ? 'Authenticating...' : 'Sign In to Portal'} <ArrowRight className="w-4 h-4" />
              </motion.button>
            </form>
          ) : (
            <form onSubmit={otpSent ? handleVerifyOtp : handleSendOtp} className="space-y-4">
              {!otpSent ? (
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Phone Number</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 absolute left-3.5 top-3.5 text-zinc-500" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 99447 88047"
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-[#fff600] transition"
                    />
                  </div>
                </div>
              ) : (
                <div>
                  {otpMessage && (
                    <p className="text-xs text-[#fff600] bg-[#fff600]/10 border border-[#fff600]/30 p-2.5 rounded-lg mb-3">
                      {otpMessage}
                    </p>
                  )}
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Enter 6-Digit OTP</label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 absolute left-3.5 top-3.5 text-zinc-500" />
                    <input
                      type="text"
                      maxLength={6}
                      required
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      placeholder="123456"
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-center tracking-widest font-bold text-white focus:outline-none focus:border-[#fff600] transition"
                    />
                  </div>
                </div>
              )}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full btn-gold mt-2 py-3 shadow-glow-gold"
              >
                {loading ? 'Processing...' : otpSent ? 'Verify OTP & Enter' : 'Get One-Time OTP'}
              </motion.button>
            </form>
          )}

          <div className="text-center text-xs text-zinc-400 mt-6 space-y-1.5">
            <p>
              Don't have an account?{' '}
              <Link to="/register" className="text-[#fff600] font-bold hover:underline">
                Register New Membership
              </Link>
            </p>
            <p>
              Are you a Student?{' '}
              <Link to="/student-register" className="text-[#fff600] font-bold hover:underline">
                🎓 Claim 20% Student Offer
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
