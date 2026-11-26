import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  ShieldCheck,
  CheckCircle,
  ThumbsUp,
} from 'lucide-react';
import { BanoQabilLogo } from '../common/BanoQabilLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Col 1: Brand & Mission */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <BanoQabilLogo size="md" light={true} showSubtitle={true} />
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              A transformative youth development initiative in District Rahim Yar Khan providing 100% free IT scholarships in Web Engineering, Artificial Intelligence, Graphic Design, Mobile Apps, and International Freelancing.
            </p>
            
            {/* Facebook Page Official Follower Box */}
            <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                <svg className="w-4 h-4 fill-blue-500" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                <span>Official Facebook Page</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Follow our official page for real campus photos, test schedules & merit lists.
              </p>
              <a
                href="https://www.facebook.com/BanoQabilRYK/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 w-full py-1.5 px-3 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-lg transition-colors"
              >
                <ThumbsUp className="w-3.5 h-3.5" />
                Follow @BanoQabilRYK
                <ExternalLink className="w-3 h-3 ml-0.5" />
              </a>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-950 text-emerald-400 border border-emerald-800/60">
                <ShieldCheck className="w-3.5 h-3.5" />
                Verified IT Training Program
              </span>
            </div>
          </div>

          {/* Col 2: High Demand IT Courses */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              IT Courses
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/courses/full-stack-web-development" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                  Full Stack Web Development (MERN)
                </Link>
              </li>
              <li>
                <Link to="/courses/python-and-ai" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                  Python & Applied Artificial Intelligence
                </Link>
              </li>
              <li>
                <Link to="/courses/graphic-designing-ui-ux" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                  Graphic Designing & UI/UX Design
                </Link>
              </li>
              <li>
                <Link to="/courses/mobile-app-flutter" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                  Flutter Mobile App Engineering
                </Link>
              </li>
              <li>
                <Link to="/courses/cyber-security-ethical-hacking" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                  Cyber Security & Ethical Hacking
                </Link>
              </li>
              <li>
                <Link to="/courses/digital-marketing-seo-freelancing" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                  Digital Marketing & Freelancing
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Links & Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Student & Public Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/apply" className="hover:text-emerald-400 transition-colors">
                  Apply Online (Batch 1 2026)
                </Link>
              </li>
              <li>
                <Link to="/track" className="hover:text-emerald-400 transition-colors">
                  Track Application Status
                </Link>
              </li>
              <li>
                <Link to="/admission-process" className="hover:text-emerald-400 transition-colors">
                  Admission Journey & Timeline
                </Link>
              </li>
              <li>
                <Link to="/verify-certificate" className="hover:text-emerald-400 transition-colors">
                  Public Certificate Verification
                </Link>
              </li>
              <li>
                <Link to="/announcements" className="hover:text-emerald-400 transition-colors">
                  Announcements & Merit Lists
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="hover:text-emerald-400 transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link to="/auth/login" className="hover:text-emerald-400 transition-colors">
                  Staff & Student Portal Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Rahim Yar Khan Campuses & Helpline */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Rahim Yar Khan Campuses
            </h3>
            <div className="space-y-3.5 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 mt-1 shrink-0" />
                <div>
                  <strong className="text-white block">Main Campus RYK:</strong>
                  <span className="text-slate-400 text-xs">
                    Railway Road, Near Model Town, Rahim Yar Khan
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 mt-1 shrink-0" />
                <div>
                  <strong className="text-white block">Trust Colony Campus:</strong>
                  <span className="text-slate-400 text-xs">
                    Near Outfitters, Alkhidmat Complex, Trust Colony, RYK
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 mt-1 shrink-0" />
                <div>
                  <strong className="text-white block">City Tech Center:</strong>
                  <span className="text-slate-400 text-xs">
                    Khanpur Road, Opposite Govt Degree College, RYK
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 mt-1 shrink-0" />
                <div>
                  <strong className="text-white block">Sadiqabad Sub-Campus:</strong>
                  <span className="text-slate-400 text-xs">
                    Allama Iqbal Road, Near Tehsil Complex, Sadiqabad
                  </span>
                </div>
              </div>
              <div className="pt-2 border-t border-slate-800 space-y-1.5 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Helpline: +92 68 5871234 / +92 300 1234567</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-emerald-400" />
                  <span>admissions@banoqabil-ryk.pk</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} Bano Qabil Rahim Yar Khan. All rights reserved. Dedicated to digital youth empowerment in Southern Punjab.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/about" className="hover:text-slate-400">About Institute</Link>
            <span>•</span>
            <Link to="/contact" className="hover:text-slate-400">Campus Map</Link>
            <span>•</span>
            <Link to="/verify-certificate" className="hover:text-slate-400">Verify Credentials</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
