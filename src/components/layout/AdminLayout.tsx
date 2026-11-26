import React, { useState } from 'react';
import { Link, useLocation, Outlet, useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  LayoutDashboard,
  FileText,
  Users,
  BookOpen,
  Calendar,
  UserCheck,
  CheckSquare,
  Award,
  DollarSign,
  Bell,
  Globe,
  ShieldCheck,
  LogOut,
  Menu,
  X,
  Sparkles,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import type { UserRole } from '../../types/database';
import { BanoQabilLogo } from '../common/BanoQabilLogo';
import { ThemeToggle } from '../common/ThemeToggle';

export const AdminLayout: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const { user, role, logout, switchDemoRole } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const navItems = [
    { label: 'Overview Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Admissions Queue', path: '/admin/applications', icon: FileText },
    { label: 'Student Directory', path: '/admin/students', icon: Users },
    { label: 'Course Catalog', path: '/admin/courses', icon: BookOpen },
    { label: 'Batches & Timetable', path: '/admin/batches', icon: Calendar },
    { label: 'Teachers & Staff', path: '/admin/staff', icon: UserCheck },
    { label: 'Attendance Registry', path: '/admin/attendance', icon: CheckSquare },
    { label: 'Exams & Results', path: '/admin/examinations', icon: Award },
    { label: 'Fees & Deposits', path: '/admin/payments', icon: DollarSign },
    { label: 'Certificates Registry', path: '/admin/certificates', icon: ShieldCheck },
    { label: 'Announcements', path: '/admin/announcements', icon: Bell },
    { label: 'Website CMS', path: '/admin/cms', icon: Globe },
    { label: 'Reports & Export', path: '/admin/reports', icon: FileText },
  ];

  const handleRoleSwitch = (newRole: UserRole) => {
    switchDemoRole(newRole);
    if (newRole === 'student') {
      navigate('/student/dashboard');
    } else if (newRole === 'teacher') {
      navigate('/teacher/dashboard');
    } else {
      navigate('/admin/dashboard');
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex bg-slate-100 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors">
      {/* Sidebar for Desktop */}
      <aside className="hidden lg:flex lg:flex-col w-64 bg-slate-900 border-r border-slate-800 text-slate-300">
        {/* Brand header */}
        <div className="h-20 flex items-center px-4 border-b border-slate-800">
          <Link to="/" className="flex items-center">
            <BanoQabilLogo size="sm" light={true} showSubtitle={true} />
          </Link>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/80'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* View Public Website Link */}
        <div className="p-3 border-t border-slate-800">
          <Link
            to="/"
            target="_blank"
            className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <span>View Public Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </aside>

      {/* Main Content Container */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="h-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 sm:px-8 flex items-center justify-between gap-4 sticky top-0 z-30 transition-colors">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <div className="hidden sm:block text-xs text-slate-500 dark:text-slate-400">
              Campus: <strong className="text-slate-800 dark:text-slate-200">Rahim Yar Khan Main Campus</strong>
            </div>
          </div>

          {/* Quick Evaluator Role Switcher & User Profile */}
          <div className="flex items-center gap-3">
            <ThemeToggle />

            <div className="hidden sm:flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs border border-slate-200 dark:border-slate-700">
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 px-2 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-500" /> Switch:
              </span>
              <select
                value={role}
                onChange={(e) => handleRoleSwitch(e.target.value as UserRole)}
                className="bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-2 py-1 text-xs font-semibold text-slate-800 dark:text-slate-200 focus:outline-hidden"
              >
                <option value="super_admin">Super Admin</option>
                <option value="institute_admin">Institute Admin</option>
                <option value="admission_officer">Admission Officer</option>
                <option value="accountant">Accountant</option>
                <option value="teacher">Teacher</option>
                <option value="student">Student</option>
              </select>
            </div>

            <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-700">
              <div className="text-right hidden md:block">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block leading-tight">
                  {user?.fullName || 'Administrator'}
                </span>
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold uppercase tracking-wider block">
                  {role.replace('_', ' ')}
                </span>
              </div>

              <button
                onClick={handleLogout}
                title="Log Out"
                className="p-2 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Sidebar Drawer */}
        {sidebarOpen && (
          <div className="lg:hidden bg-slate-900 border-b border-slate-800 text-slate-300 px-4 py-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold ${
                    active ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        )}

        {/* Page Content Body */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl mx-auto w-full">
          {children || <Outlet />}
        </main>
      </div>
    </div>
  );
};
