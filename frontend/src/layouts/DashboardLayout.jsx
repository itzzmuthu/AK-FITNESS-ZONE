import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { GYM_DETAILS } from '../utils/constants';
import {
  Dumbbell,
  LayoutDashboard,
  User,
  Calendar,
  Utensils,
  TrendingUp,
  CreditCard,
  MessageSquare,
  Settings,
  LogOut,
  Menu,
  X,
  Shield,
  QrCode,
  Users,
  BarChart3
} from 'lucide-react';

export default function DashboardLayout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const getNavLinks = () => {
    if (user?.role === 'ADMIN') {
      return [
        { name: 'Analytics & Overview', path: '/admin', icon: BarChart3 },
        { name: 'Manage Members', path: '/admin/members', icon: Users },
        { name: 'Trainers Roster', path: '/admin/trainers', icon: Shield },
        { name: 'Membership Plans', path: '/admin/plans', icon: CreditCard },
        { name: 'Attendance Logs', path: '/admin/attendance', icon: Calendar },
      ];
    }
    if (user?.role === 'TRAINER') {
      return [
        { name: 'Trainer Dashboard', path: '/trainer', icon: LayoutDashboard },
        { name: 'Assigned Members', path: '/trainer/members', icon: Users },
        { name: 'Workout Builder', path: '/trainer/workouts', icon: Dumbbell },
        { name: 'Diet Allocations', path: '/trainer/diets', icon: Utensils },
        { name: 'Member Messages', path: '/trainer/messages', icon: MessageSquare },
      ];
    }
    return [
      { name: 'Member Hub', path: '/dashboard', icon: LayoutDashboard },
      { name: 'QR Attendance Pass', path: '/dashboard/qr', icon: QrCode },
      { name: 'Workout Plan', path: '/dashboard/workout', icon: Dumbbell },
      { name: 'Diet & Nutrition', path: '/dashboard/diet', icon: Utensils },
      { name: 'Progress Tracking', path: '/dashboard/progress', icon: TrendingUp },
      { name: 'Payments & Invoices', path: '/dashboard/payments', icon: CreditCard },
      { name: 'Chat with Trainer', path: '/dashboard/chat', icon: MessageSquare },
    ];
  };

  const navLinks = getNavLinks();

  return (
    <div className="min-h-screen bg-black text-white flex flex-col md:flex-row">
      {/* Sidebar Desktop */}
      <aside className="hidden md:flex flex-col w-64 glass-panel border-r border-zinc-900 p-5 shrink-0 justify-between sticky top-0 h-screen">
        <div>
          {/* Brand Header */}
          <Link to="/" className="flex items-center gap-3 mb-8 group">
            <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-zinc-950 p-1 flex items-center justify-center border-2 border-[#fff600] shadow-[0_0_18px_rgba(255,246,0,0.4)] overflow-hidden shrink-0 transition-transform group-hover:scale-105">
              <img src="/ak-logo.png" alt="AK FITNESS ZONE Logo" className="w-full h-full object-cover rounded-full" />
            </div>
            <div>
              <h2 className="text-lg font-black font-heading text-white group-hover:text-[#fff600] transition-colors">AK <span className="text-[#fff600]">FITNESS</span></h2>
              <p className="text-[8px] text-zinc-400 uppercase tracking-widest">{GYM_DETAILS.subtitle}</p>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {navLinks.map((link, i) => {
              const Icon = link.icon;
              const active = location.pathname === link.path;
              return (
                <Link
                  key={i}
                  to={link.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition-all ${
                    active
                      ? 'bg-[#fff600] text-black shadow-glow-gold font-bold'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Card */}
        <div className="pt-4 border-t border-zinc-900">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400"}
                alt={user?.name}
                className="w-9 h-9 rounded-xl object-cover border border-zinc-800"
              />
              <div className="overflow-hidden">
                <h4 className="text-xs font-bold text-white truncate">{user?.name}</h4>
                <span className="inline-block text-[9px] font-bold text-black uppercase tracking-wider bg-[#fff600] px-1.5 py-0.5 rounded">
                  {user?.role}
                </span>
              </div>
            </div>
            <button
              onClick={logout}
              className="p-2 text-zinc-400 hover:text-[#fff600] transition"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Top Navbar */}
      <div className="md:hidden glass-panel border-b border-zinc-900 p-4 flex items-center justify-between sticky top-0 z-40">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-12 h-12 rounded-full bg-zinc-950 p-1 flex items-center justify-center border-2 border-[#fff600] shadow-[0_0_12px_rgba(255,246,0,0.4)] overflow-hidden shrink-0">
            <img src="/ak-logo.png" alt="AK FITNESS ZONE Logo" className="w-full h-full object-cover rounded-full" />
          </div>
          <span className="text-base font-black font-heading text-white group-hover:text-[#fff600] transition-colors">AK <span className="text-[#fff600]">FITNESS</span></span>
        </Link>
        <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 text-zinc-300">
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="md:hidden glass-panel border-b border-zinc-900 p-4 space-y-2 sticky top-16 z-40 bg-black">
          {navLinks.map((link, i) => {
            const Icon = link.icon;
            return (
              <Link
                key={i}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold text-zinc-300 hover:bg-[#fff600]/20"
              >
                <Icon className="w-4 h-4 text-[#fff600]" />
                <span>{link.name}</span>
              </Link>
            );
          })}
          <button onClick={logout} className="w-full text-left flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#fff600]">
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      )}

      {/* Main Dashboard Workspace */}
      <main className="flex-1 p-4 sm:p-8 max-w-7xl mx-auto overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
