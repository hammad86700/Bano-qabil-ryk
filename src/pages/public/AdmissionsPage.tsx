import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Calendar,
  CheckCircle,
  FileText,
  AlertCircle,
  HelpCircle,
  ArrowRight,
  GraduationCap,
  Clock,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { dbService } from '../../services/dbService';
import type { AdmissionSession, FAQ, Course } from '../../types/database';

export const AdmissionsPage: React.FC = () => {
  const [session, setSession] = useState<AdmissionSession | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [faqs, setFaqs] = useState<FAQ[]>([]);

  useEffect(() => {
    const load = async () => {
      const [sess, cList, faqList] = await Promise.all([
        dbService.getActiveSession(),
        dbService.getCourses(true),
        dbService.getFAQs('Admissions'),
      ]);
      setSession(sess);
      setCourses(cList);
      setFaqs(faqList);
    };
    load();
  }, []);

  return (
    <div className="space-y-16 pb-20">
      {/* Header Banner */}
      <section className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            Rahim Yar Khan Youth Intake Cycle 2026
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Admissions Information & Instructions
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            Everything you need to know about eligibility, required documents, aptitude test pattern, and securing your 100% free IT scholarship seat.
          </p>
          <div className="pt-2">
            <Link
              to="/apply"
              className="inline-flex items-center gap-2 px-7 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl shadow-lg transition-transform transform hover:-translate-y-0.5"
            >
              Start Online Application Now
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Current Session Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-2">
            <div>
              <span className="text-xs uppercase font-bold text-emerald-600">Active Intake Session</span>
              <h2 className="text-xl font-bold text-slate-900">{session?.name || 'Bano Qabil RYK - Batch 1'}</h2>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full w-fit">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              Admissions Open
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-xs text-slate-500 block">Registration Start Date:</span>
              <strong className="text-sm font-bold text-slate-900">
                {session?.start_date || 'November 01, 2026'}
              </strong>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-xs text-slate-500 block">Registration Deadline:</span>
              <strong className="text-sm font-bold text-slate-900">
                {session?.end_date || 'December 31, 2026'}
              </strong>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-xs text-slate-500 block">Entrance Aptitude Test:</span>
              <strong className="text-sm font-bold text-slate-900">
                {session?.test_date || 'January 10, 2027'}
              </strong>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-xs text-slate-500 block">Classes Commencement:</span>
              <strong className="text-sm font-bold text-slate-900">
                {session?.classes_start_date || 'January 25, 2027'}
              </strong>
            </div>
          </div>
        </div>
      </section>

      {/* Eligibility & Documents */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Eligibility Requirements */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-xs">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-emerald-600" />
              Eligibility Requirements
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span><strong>Domicile/Residency:</strong> Candidate or family must belong to District Rahim Yar Khan (Tehsils: RYK, Sadiqabad, Khanpur, Liaquatpur).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span><strong>Academic Qualification:</strong> Minimum Matriculation (Science/Arts/Computer) or Intermediate. CS/IT background is preferred for advanced tracks.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span><strong>Age Limit:</strong> Typically between 15 to 35 years old.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span><strong>Attendance Commitment:</strong> Minimum 80% physical attendance required to maintain the scholarship and earn certification.</span>
              </li>
            </ul>
          </div>

          {/* Required Documents */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-xs">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-emerald-600" />
              Required Documents for Upload
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span><strong>CNIC or Form-B:</strong> Clear scanned copy or photo of applicant's CNIC (Front & Back) or Smart Form-B if under 18.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span><strong>Educational Certificate / Marksheet:</strong> Latest qualification certificate (Matric/Inter/Graduation).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span><strong>Recent Passport Photograph:</strong> Front-facing formal photograph with light background.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span><strong>Guardian Contact:</strong> Valid active mobile number of father or guardian for verification.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Step Roadmap Link */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 space-y-4">
          <h2 className="text-xl font-bold text-slate-900">Want to See the Complete Selection Flow?</h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
            From online registration and entrance testing to interview and final batch schedule allocation.
          </p>
          <Link
            to="/admission-process"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl transition-colors"
          >
            Explore 10-Step Admission Journey →
          </Link>
        </div>
      </section>

      {/* Admission FAQs */}
      {faqs.length > 0 && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <h3 className="text-lg font-bold text-slate-900 text-center">
            Admissions FAQs
          </h3>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details
                key={f.id}
                className="group bg-white rounded-xl border border-slate-200 p-4"
              >
                <summary className="flex items-center justify-between font-bold text-slate-800 cursor-pointer text-sm list-none">
                  <span>{f.question}</span>
                  <span className="text-emerald-600 font-bold ml-4 group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {f.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
