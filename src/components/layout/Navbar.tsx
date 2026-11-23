import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  GraduationCap,
  Menu,
  X,
  Phone,
  Mail,
  Search,
  LogIn,
  Sparkles,
  MapPin,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'IT Courses', path: '/courses' },
    { label: 'Admissions', path: '/admissions' },
    { label: 'Admission Journey', path: '/admission-process' },
    { label: 'Announcements', path: '/announcements' },
    { label: 'FAQs', path: '/faqs' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm border-b border-slate-200">
      {/* Top Notification Bar */}
      <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              Admissions Open 2026: 100% Free IT Scholarships in Rahim Yar Khan
            </span>
            <span className="hidden lg:inline-block text-slate-500">|</span>
            <span className="hidden lg:inline-flex items-center gap-1 text-slate-300">
              <MapPin className="w-3 h-3 text-emerald-400" />
              Railway Road & Khanpur Road Campuses
            </span>
          </div>
          <div className="flex items-center gap-4 text-slate-300">
            <a href="tel:+92685871234" className="hover:text-white flex items-center gap-1">
              <Phone className="w-3 h-3 text-emerald-400" />
              +92 68 5871234
            </a>
            <span>|</span>
            <a href="mailto:info@banoqabil-ryk.pk" className="hover:text-white flex items-center gap-1">
              <Mail className="w-3 h-3 text-emerald-400" />
              info@banoqabil-ryk.pk
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Brand Logo & Institutional Identity */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              <GraduationCap className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold tracking-tight text-slate-900 group-hover:text-emerald-700 transition-colors">
                  BANO QABIL
                </span>
                <span className="text-xs bg-emerald-100 text-emerald-800 font-semibold px-2 py-0.5 rounded-full">
                  RYK
                </span>
              </div>
              <p className="text-xs font-medium text-slate-500">
                Rahim Yar Khan • Youth IT Program
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isActive(link.path)
                    ? 'text-emerald-700 bg-emerald-50 font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center gap-2.5">
            <Link
              to="/track"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:text-emerald-700 bg-slate-100 hover:bg-emerald-50 rounded-lg border border-slate-200 transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              Track Application
            </Link>

            <Link
              to="/apply"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm shadow-emerald-600/30 transition-all hover:scale-[1.02]"
            >
              Apply Online
            </Link>

            <Link
              to="/auth/login"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 rounded-lg border border-slate-300 transition-colors"
            >
              <LogIn className="w-3.5 h-3.5 text-slate-500" />
              Portal Login
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              to="/apply"
              className="px-3 py-1.5 text-xs font-semibold text-white bg-emerald-600 rounded-lg"
            >
              Apply
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-2 pb-6 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2.5 rounded-lg text-base font-medium ${
                isActive(link.path)
                  ? 'text-emerald-700 bg-emerald-50 font-semibold'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4 border-t border-slate-200 grid grid-cols-2 gap-2">
            <Link
              to="/track"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1 px-3 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg"
            >
              <Search className="w-4 h-4" />
              Track Status
            </Link>
            <Link
              to="/auth/login"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1 px-3 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg"
            >
              <LogIn className="w-4 h-4" />
              Login Portal
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
