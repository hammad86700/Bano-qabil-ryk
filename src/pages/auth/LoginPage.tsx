import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  GraduationCap,
  LogIn,
  Lock,
  Mail,
  ShieldCheck,
  User,
  Users,
  Sparkles,
  ArrowRight,
  Eye,
  EyeOff,
} from 'lucide-react';
import { useAuth, DEMO_USERS } from '../../context/AuthContext';
import type { UserRole } from '../../types/database';

export const LoginPage: React.FC = () => {
  const { login, switchDemoRole } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectUrl = searchParams.get('redirect');

  const [activeTab, setActiveTab] = useState<'student' | 'staff'>('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const ok = await login(email, password, activeTab === 'student' ? 'student' : undefined);
      if (ok) {
        if (redirectUrl) {
          navigate(redirectUrl);
        } else if (activeTab === 'student') {
          navigate('/student/dashboard');
        } else {
          navigate('/admin/dashboard');
        }
      } else {
        setError('Invalid email or password. Please try again.');
      }
    } catch {
      setError('An unexpected error occurred during login.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickRoleSelect = (roleKey: UserRole) => {
    switchDemoRole(roleKey);
    if (roleKey === 'student') {
      navigate('/student/dashboard');
    } else if (roleKey === 'teacher') {
      navigate('/teacher/dashboard');
    } else {
      navigate('/admin/dashboard');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <div className="w-12 h-12 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md">
              <GraduationCap className="w-7 h-7" />
            </div>
          </Link>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Sign In to Bano Qabil Portal
          </h1>
          <p className="text-xs text-slate-500">
            Rahim Yar Khan • Student & Institutional Management
          </p>
        </div>

        {/* Tab Selection */}
        <div className="bg-slate-200/80 p-1 rounded-xl grid grid-cols-2 gap-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              setActiveTab('student');
              setEmail('hamza.student@banoqabil.pk');
              setPassword('password123');
            }}
            className={`py-2 rounded-lg transition-colors flex items-center justify-center gap-2 ${
              activeTab === 'student'
                ? 'bg-white text-emerald-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            Student Login
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('staff');
              setEmail('superadmin@banoqabil.pk');
              setPassword('password123');
            }}
            className={`py-2 rounded-lg transition-colors flex items-center justify-center gap-2 ${
              activeTab === 'staff'
                ? 'bg-white text-emerald-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Staff & Faculty Login
          </button>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSignIn} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">
                Email Address *
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={activeTab === 'student' ? 'student@banoqabil.pk' : 'staff@banoqabil.pk'}
                  className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Password *</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm rounded-xl transition-colors shadow-xs"
            >
              <LogIn className="w-4 h-4" />
              {loading ? 'Authenticating...' : `Sign In as ${activeTab === 'student' ? 'Student' : 'Staff'}`}
            </button>
          </form>

          {activeTab === 'student' && (
            <div className="pt-2 text-center text-xs text-slate-500 border-t border-slate-100">
              Don't have an account yet?{' '}
              <Link to="/auth/register" className="text-emerald-700 font-bold hover:underline">
                Create Student Account
              </Link>
            </div>
          )}
        </div>

        {/* Quick Demo Role Selector for Institutional Reviewers */}
        <div className="bg-slate-100 rounded-2xl border border-slate-200 p-5 space-y-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Institutional Evaluation — Quick One-Click Switcher:
          </div>
          <p className="text-[11px] text-slate-500">
            Click any role to test its dedicated permissions, dashboard, and workflows instantly:
          </p>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              type="button"
              onClick={() => handleQuickRoleSelect('super_admin')}
              className="p-2 text-left bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 rounded-lg transition-colors font-semibold text-slate-800"
            >
              🛡️ Super Admin
            </button>
            <button
              type="button"
              onClick={() => handleQuickRoleSelect('admission_officer')}
              className="p-2 text-left bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 rounded-lg transition-colors font-semibold text-slate-800"
            >
              📋 Admission Officer
            </button>
            <button
              type="button"
              onClick={() => handleQuickRoleSelect('accountant')}
              className="p-2 text-left bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 rounded-lg transition-colors font-semibold text-slate-800"
            >
              💰 Accountant
            </button>
            <button
              type="button"
              onClick={() => handleQuickRoleSelect('teacher')}
              className="p-2 text-left bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 rounded-lg transition-colors font-semibold text-slate-800"
            >
              👨‍🏫 Teacher / Instructor
            </button>
            <button
              type="button"
              onClick={() => handleQuickRoleSelect('student')}
              className="col-span-2 p-2 text-center bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 rounded-lg transition-colors font-semibold text-emerald-800"
            >
              🎓 Student Portal (Hamza Farooq)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
