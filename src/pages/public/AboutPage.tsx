import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Target,
  Compass,
  CheckCircle,
  Building,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Users,
  Award,
  ThumbsUp,
  ExternalLink,
} from 'lucide-react';
import { dbService } from '../../services/dbService';
import type { Campus, WebsiteContent } from '../../types/database';
import { BanoQabilLogo } from '../../components/common/BanoQabilLogo';

export const AboutPage: React.FC = () => {
  const [campuses, setCampuses] = useState<Campus[]>([]);
  const [aboutContent, setAboutContent] = useState<WebsiteContent | null>(null);

  useEffect(() => {
    const loadData = async () => {
      const [campList, content] = await Promise.all([
        dbService.getCampuses(),
        dbService.getWebsiteContent('about_section'),
      ]);
      setCampuses(campList);
      setAboutContent(content);
    };
    loadData();
  }, []);

  return (
    <div className="space-y-16 pb-20">
      {/* Header Banner */}
      <section className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="flex justify-center mb-2">
            <BanoQabilLogo size="lg" light={true} showSubtitle={true} />
          </div>
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
            About Institute
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            About Bano Qabil Rahim Yar Khan
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            A pioneering digital skills and youth empowerment program delivering 100% free IT scholarships to boys and girls across District Rahim Yar Khan.
          </p>
          <div className="pt-2">
            <a
              href="https://www.facebook.com/BanoQabilRYK/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-blue-300 bg-blue-500/20 border border-blue-400/30 px-4 py-1.5 rounded-full hover:bg-blue-500/30 transition-colors"
            >
              <ThumbsUp className="w-3.5 h-3.5" />
              Follow official announcements on Facebook (@BanoQabilRYK)
              <ExternalLink className="w-3 h-3 ml-0.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Our Mission</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              To provide world-class, practical, and completely accessible IT education to every motivated young mind in Rahim Yar Khan. By removing financial obstacles and introducing cutting-edge software engineering, artificial intelligence, and design curricula, we enable youth to earn dignified remote livelihoods and fuel the national economy.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
              <Compass className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Our Vision</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              To establish District Rahim Yar Khan as an internationally recognized technology and freelancing powerhouse in Southern Punjab, producing thousands of certified programmers, remote digital specialists, and tech entrepreneurs who drive community prosperity.
            </p>
          </div>
        </div>
      </section>

      {/* Core Educational Objectives */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs uppercase font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
            Key Objectives
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Educational Objectives & Values
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-3">
            <CheckCircle className="w-6 h-6 text-emerald-600" />
            <h3 className="text-base font-bold text-slate-900">Hands-on Practical Mastery</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every course emphasizes lab assignments, real client simulators, and production capstone projects rather than dry theoretical exams.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-3">
            <CheckCircle className="w-6 h-6 text-emerald-600" />
            <h3 className="text-base font-bold text-slate-900">Uncompromised Meritocracy</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Admissions and seat allocations are determined 100% by competitive aptitude assessment and verification, ensuring equal access for all tehsils.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-3">
            <CheckCircle className="w-6 h-6 text-emerald-600" />
            <h3 className="text-base font-bold text-slate-900">Youth Financial Independence</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Equipping students with verified digital skills to earn through Upwork, Fiverr, international software houses, or local tech startups.
            </p>
          </div>
        </div>
      </section>

      {/* Rahim Yar Khan Campus Information */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs uppercase font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
            Our Presence
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Rahim Yar Khan Campuses
          </h2>
          <p className="text-slate-600 text-sm">
            Visit our fully equipped physical campuses across District Rahim Yar Khan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {campuses.map((camp) => (
            <div
              key={camp.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4 hover:border-emerald-400 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                  {camp.code}
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
              </div>

              <h3 className="text-lg font-bold text-slate-900">{camp.name}</h3>

              <div className="space-y-2 text-xs text-slate-600">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                  <span>{camp.address}</span>
                </div>
                {camp.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{camp.phone}</span>
                  </div>
                )}
                {camp.email && (
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{camp.email}</span>
                  </div>
                )}
                {camp.in_charge_name && (
                  <div className="flex items-center gap-2 pt-2 border-t border-slate-100 font-medium text-slate-700">
                    <Users className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Campus In-charge: {camp.in_charge_name}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section className="max-w-4xl mx-auto px-4 text-center">
        <div className="bg-slate-900 text-white rounded-2xl p-8 sm:p-10 space-y-4 shadow-xl">
          <h2 className="text-2xl font-bold">Join the Next Batch in Rahim Yar Khan</h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            Take the first step toward a high-earning digital career. Registration takes only 3 minutes.
          </p>
          <div className="pt-2">
            <Link
              to="/apply"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-xl shadow-md transition-colors"
            >
              Start Online Application
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
