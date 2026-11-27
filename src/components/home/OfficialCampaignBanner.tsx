import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  Maximize2,
  X,
  CheckCircle2,
  Laptop,
  GraduationCap,
  Building,
  Users,
  Compass,
} from 'lucide-react';

export const OfficialCampaignBanner: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'master' | 'youth'>('master');
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="relative group overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl transition-all">
        {/* Subtle glowing ambient halo */}
        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/10 via-teal-500/15 to-blue-500/10 rounded-3xl blur-xl opacity-70 group-hover:opacity-100 transition duration-700 pointer-events-none" />

        <div className="relative z-10">
          {/* Header Switcher Tabs */}
          <div className="px-4 sm:px-6 pt-4 pb-3 border-b border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-slate-50/70 dark:bg-slate-950/60 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Official Campus & Campaign Media
              </span>
            </div>

            {/* Tab Buttons */}
            <div className="flex items-center gap-1.5 p-1 bg-slate-200/70 dark:bg-slate-800/80 rounded-xl">
              <button
                type="button"
                onClick={() => setActiveTab('master')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'master'
                    ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                🏛️ Official Campus & IT Labs
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('youth')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'youth'
                    ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                🎓 Youth IT Drive
              </button>
            </div>
          </div>

          {/* Banner Image Container - 100% Fully Responsive with Zoom Feature */}
          <div className="relative w-full overflow-hidden bg-slate-950">
            {activeTab === 'master' ? (
              <div className="relative group/img cursor-pointer" onClick={() => setIsZoomOpen(true)}>
                <img
                  src="/images/banners/bano-qabil-ryk-master-banner.jpg"
                  alt="Bano Qabil Rahim Yar Khan - Official Campus & Labs Master Banner"
                  className="w-full h-auto max-h-[70vh] object-contain object-center block mx-auto transition-transform duration-500 group-hover/img:scale-[1.01]"
                  loading="lazy"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsZoomOpen(true);
                  }}
                  className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950/80 hover:bg-slate-900 text-white text-xs font-semibold backdrop-blur-md border border-white/20 shadow-lg transition-all"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Click to Expand Full HD</span>
                </button>
              </div>
            ) : (
              <div className="relative group/img cursor-pointer" onClick={() => setIsZoomOpen(true)}>
                <img
                  src="/images/banners/bano-qabil-youth-banner.jpg"
                  alt="Free IT Education for Youth - Bano Qabil Rahim Yar Khan"
                  className="w-full h-auto max-h-[70vh] object-contain object-center block mx-auto transition-transform duration-500 group-hover/img:scale-[1.01]"
                  loading="lazy"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsZoomOpen(true);
                  }}
                  className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950/80 hover:bg-slate-900 text-white text-xs font-semibold backdrop-blur-md border border-white/20 shadow-lg transition-all"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Click to Expand Full HD</span>
                </button>
              </div>
            )}
          </div>

          {/* Master Banner Highlights Bar */}
          {activeTab === 'master' && (
            <div className="px-4 py-3 bg-emerald-950/10 dark:bg-emerald-950/30 border-t border-emerald-500/20 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center text-xs text-slate-700 dark:text-slate-300">
              <div className="flex items-center justify-center gap-1.5 py-1">
                <Laptop className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span className="font-semibold">Female Coding Lab</span>
              </div>
              <div className="flex items-center justify-center gap-1.5 py-1">
                <GraduationCap className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span className="font-semibold">Convocation Arena</span>
              </div>
              <div className="flex items-center justify-center gap-1.5 py-1">
                <Laptop className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span className="font-semibold">Male IT Computer Lab</span>
              </div>
              <div className="flex items-center justify-center gap-1.5 py-1">
                <Building className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span className="font-semibold">Campus Entrance RYK</span>
              </div>
            </div>
          )}

          {/* Bottom Integrated Action Bar */}
          <div className="p-4 sm:p-6 bg-slate-50 dark:bg-slate-900/90 border-t border-slate-200/80 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-center md:text-left">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                  {activeTab === 'master'
                    ? 'Bano Qabil Rahim Yar Khan • Learn • Grow • Achieve'
                    : 'Join Bano Qabil Rahim Yar Khan • 100% Free IT Scholarships'}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {activeTab === 'master'
                    ? 'Equipped with separate dedicated physical computer labs for female and male students across Rahim Yar Khan.'
                    : 'Empowering matric, intermediate, and graduate youth with hands-on digital employment skills.'}
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-3 w-full sm:w-auto justify-center shrink-0">
              <Link
                to="/courses"
                className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors shadow-2xs"
              >
                View IT Courses
              </Link>
              <Link
                to="/apply"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl shadow-md shadow-emerald-600/20 transition-all transform hover:-translate-y-0.5"
              >
                Apply for Admission
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Zoom Modal */}
      {isZoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
          onClick={() => setIsZoomOpen(false)}
        >
          {/* Modal Header */}
          <div className="w-full max-w-6xl flex items-center justify-between pb-3 text-white">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-md border border-emerald-800">
                Full HD View
              </span>
              <span className="text-sm font-semibold truncate">
                {activeTab === 'master'
                  ? 'Bano Qabil Rahim Yar Khan — Campus & IT Lab Master Composite'
                  : 'Free IT Education for Youth Campaign Banner'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsZoomOpen(false)}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Image */}
          <div
            className="w-full max-w-6xl max-h-[82vh] overflow-hidden flex items-center justify-center rounded-2xl border border-white/10 bg-slate-950"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={
                activeTab === 'master'
                  ? '/images/banners/bano-qabil-ryk-master-banner.jpg'
                  : '/images/banners/bano-qabil-youth-banner.jpg'
              }
              alt="Expanded view"
              className="w-full h-auto max-h-[80vh] object-contain select-none"
            />
          </div>

          <p className="text-xs text-slate-400 mt-2 text-center">
            Click anywhere outside or press Close to return to the page
          </p>
        </div>
      )}
    </section>
  );
};
