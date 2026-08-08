import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { GYM_DETAILS } from '../utils/constants';
import { GraduationCap, ShieldCheck, Upload, ArrowRight, AlertCircle, CheckCircle2, User, Mail, Phone, Lock, School } from 'lucide-react';

export default function StudentRegister() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    institution_name: '',
    password: '',
    confirmPassword: '',
  });

  const [idCardImage, setIdCardImage] = useState(null);
  const [idCardPreview, setIdCardPreview] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('Image file size must be under 5MB.');
        return;
      }
      setIdCardImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setIdCardPreview(reader.result);
      };
      reader.readAsDataURL(file);
      setError(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match. Please re-enter.');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (!idCardPreview) {
      setError('Please upload your Student ID Card image to claim your student discount.');
      return;
    }

    setLoading(true);

    try {
      await register({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        role: 'MEMBER',
        is_student: true,
        institution_name: formData.institution_name,
        student_id_card: idCardPreview,
      });

      // Redirect to Member Dashboard after successful student registration
      navigate('/dashboard');
    } catch (err) {
      console.error('Student registration error:', err);
      setError(err.response?.data?.message || 'Registration failed. Please check details and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-center items-center px-4 py-12 selection:bg-[#fff600] selection:text-black relative overflow-hidden">
      {/* Ambient Radial Background */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#fff600]/10 blur-[180px] rounded-full pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-xl relative z-10"
      >
        {/* Header Branding */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-4 mb-4 group">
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

          {/* Student Special Offer Badge Header */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#fff600]/15 border border-[#fff600]/40 text-[#fff600] text-xs font-bold uppercase tracking-wider mb-3 shadow-glow-soft">
            <GraduationCap className="w-4 h-4 text-[#fff600]" /> SPECIAL STUDENT OFFER — 20% DISCOUNT
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-white uppercase font-heading">
            CLAIM YOUR <span className="text-gradient-gold">STUDENT DISCOUNT</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto mt-2">
            Upload your School or College Student ID Card to verify your status & get an instant <strong className="text-[#fff600]">20% OFF</strong> on all AK Fitness Zone plans!
          </p>
        </div>

        {/* Card Form */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-zinc-800/90 shadow-2xl bg-black/80 backdrop-blur-2xl">
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 rounded-2xl bg-red-950/60 border border-red-800/80 text-red-300 text-xs font-semibold flex items-center gap-3"
            >
              <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
              <span>{error}</span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold text-zinc-300 mb-1.5 uppercase tracking-wider">
                Full Name <span className="text-[#fff600]">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 pl-10 pr-4 text-xs text-white focus:outline-none focus:border-[#fff600] transition"
                />
              </div>
            </div>

            {/* Email & Phone Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-zinc-300 mb-1.5 uppercase tracking-wider">
                  Email Address <span className="text-[#fff600]">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    placeholder="student@college.edu"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 pl-10 pr-4 text-xs text-white focus:outline-none focus:border-[#fff600] transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-300 mb-1.5 uppercase tracking-wider">
                  Phone Number <span className="text-[#fff600]">*</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 pl-10 pr-4 text-xs text-white focus:outline-none focus:border-[#fff600] transition"
                  />
                </div>
              </div>
            </div>

            {/* School / College Institution Name */}
            <div>
              <label className="block text-xs font-bold text-zinc-300 mb-1.5 uppercase tracking-wider">
                School / College / Institution Name <span className="text-[#fff600]">*</span>
              </label>
              <div className="relative">
                <School className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="e.g. Government Arts College / Higher Secondary School"
                  value={formData.institution_name}
                  onChange={(e) => setFormData({ ...formData, institution_name: e.target.value })}
                  required
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 pl-10 pr-4 text-xs text-white focus:outline-none focus:border-[#fff600] transition"
                />
              </div>
            </div>

            {/* Student ID Card Upload */}
            <div className="pt-2">
              <label className="block text-xs font-bold text-[#fff600] mb-1.5 uppercase tracking-wider flex items-center justify-between">
                <span>Upload Student ID Card Image <span className="text-[#fff600]">*</span></span>
                <span className="text-[10px] text-zinc-400 font-normal">Formats: JPG, PNG (Max 5MB)</span>
              </label>

              <div className="border-2 border-dashed border-[#fff600]/40 rounded-2xl p-4 text-center bg-[#fff600]/5 hover:bg-[#fff600]/10 transition cursor-pointer relative overflow-hidden">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  required
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-20"
                />

                {idCardPreview ? (
                  <div className="relative z-10 flex flex-col items-center">
                    <img
                      src={idCardPreview}
                      alt="Student ID Card Preview"
                      className="max-h-36 rounded-xl object-contain border border-[#fff600]/60 mb-2 shadow-lg"
                    />
                    <div className="flex items-center gap-1.5 text-[#fff600] text-xs font-bold">
                      <CheckCircle2 className="w-4 h-4" /> ID Card Attached Successfully! (Click to change)
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center py-2 text-zinc-400">
                    <Upload className="w-8 h-8 text-[#fff600] mb-2 animate-pulse" />
                    <p className="text-xs font-bold text-white mb-1">Click or drag & drop your Student ID Card image</p>
                    <p className="text-[10px] text-zinc-400">ID must show your photo, name & institution</p>
                  </div>
                )}
              </div>
            </div>

            {/* Passwords Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-bold text-zinc-300 mb-1.5 uppercase tracking-wider">
                  Password <span className="text-[#fff600]">*</span>
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                    minLength={6}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 pl-10 pr-4 text-xs text-white focus:outline-none focus:border-[#fff600] transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-300 mb-1.5 uppercase tracking-wider">
                  Confirm Password <span className="text-[#fff600]">*</span>
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    required
                    minLength={6}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 pl-10 pr-4 text-xs text-white focus:outline-none focus:border-[#fff600] transition"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="btn-gold w-full py-4 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 mt-6 shadow-glow-gold"
            >
              {loading ? (
                'Verifying Student Status...'
              ) : (
                <>
                  <span>Claim  Student Discount & Register</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Links */}
          <div className="mt-6 pt-6 border-t border-zinc-800 text-center text-xs text-zinc-400 space-y-2">
            <p>
              Not a student?{' '}
              <Link to="/register" className="text-[#fff600] font-bold hover:underline">
                Standard Member Registration
              </Link>
            </p>
            <p>
              Already have an account?{' '}
              <Link to="/login" className="text-[#fff600] font-bold hover:underline">
                Sign In to Portal
              </Link>
            </p>
          </div>
        </div>

        {/* Footer info */}
        <p className="text-center text-[10px] text-zinc-500 mt-6 flex items-center justify-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-[#fff600]" /> Student discount valid for all school, college & diploma students with valid ID.
        </p>
      </motion.div>
    </div>
  );
}
