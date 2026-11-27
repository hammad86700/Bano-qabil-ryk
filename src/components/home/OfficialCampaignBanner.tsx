import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, CheckCircle2, HeartHandshake, Laptop, ShieldCheck } from 'lucide-react';

export const OfficialCampaignBanner: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="relative group overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl transition-all">
        {/* Subtle glowing background ambient halo */}
        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/10 via-teal-500/15 to-blue-500/10 rounded-3xl blur-xl opacity-70 group-hover:opacity-100 transition duration-700 pointer-events-none" />

        <div className="relative z-10">
          {/* Banner Image Container - 100% Fully Responsive on Phones, Tablets, and PCs */}
          <div className="relative w-full overflow-hidden bg-slate-950/5 dark:bg-slate-950">
            <img
              src="/images/banners/bano-qabil-youth-banner.jpg"
              alt="Free IT Education for Youth - Bano Qabil Rahim Yar Khan"
              className="w-full h-auto object-contain object-center block"
              loading="lazy"
            />
          </div>

          {/* Bottom Integrated Action Bar */}
          <div className="p-4 sm:p-6 bg-slate-50 dark:bg-slate-900/90 border-t border-slate-200/80 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-center md:text-left">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                  Join Bano Qabil Rahim Yar Khan • 100% Free IT Scholarships
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Empowering matric, intermediate, and graduate youth with hands-on digital employment skills.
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
    </section>
  );
};
