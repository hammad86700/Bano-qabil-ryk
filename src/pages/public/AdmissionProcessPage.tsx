import React from 'react';
import { Link } from 'react-router-dom';
import {
  FileCheck2,
  Send,
  Search,
  CheckCircle2,
  ClipboardList,
  MessageSquare,
  Award,
  UserCheck,
  CalendarCheck,
  GraduationCap,
  ArrowRight,
} from 'lucide-react';

export const AdmissionProcessPage: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Online Registration',
      icon: FileCheck2,
      desc: 'Create an applicant account and submit basic personal credentials (Full Name, Father Name, CNIC / Form-B, WhatsApp).',
    },
    {
      num: '02',
      title: 'Application Submission',
      icon: Send,
      desc: 'Choose your 1st and optional 2nd preferred IT course, preferred campus in Rahim Yar Khan, and preferred class slot (Morning/Evening).',
    },
    {
      num: '03',
      title: 'Application Verification',
      icon: Search,
      desc: 'Our admissions desk verifies the authenticity of submitted academic certificates and CNIC records against regional board criteria.',
    },
    {
      num: '04',
      title: 'Eligibility Assessment',
      icon: CheckCircle2,
      desc: 'Verification of minimum educational qualifications, domicile residency in District RYK, and course prerequisite readiness.',
    },
    {
      num: '05',
      title: 'Entry Aptitude Test',
      icon: ClipboardList,
      desc: 'An automated computer/paper aptitude test covering basic English, logical thinking, arithmetic, and general computer fundamentals.',
    },
    {
      num: '06',
      title: 'Interview & Counseling',
      icon: MessageSquare,
      desc: 'Short 5-minute motivational interview with industry instructors to assess applicant passion, discipline, and course compatibility.',
    },
    {
      num: '07',
      title: 'Merit List / Selection',
      icon: Award,
      desc: 'Official 100% merit lists published on the Bano Qabil portal with notification alerts delivered via SMS/WhatsApp.',
    },
    {
      num: '08',
      title: 'Enrollment Confirmation',
      icon: UserCheck,
      desc: 'Selected students confirm their acceptance and receive their permanent Student Registration ID (e.g. BQ-ST-2026-001).',
    },
    {
      num: '09',
      title: 'Batch & Lab Allocation',
      icon: CalendarCheck,
      desc: 'Allocation of student into designated morning, afternoon (female-dedicated), or evening batch at the nearest campus.',
    },
    {
      num: '10',
      title: 'Classes Begin',
      icon: GraduationCap,
      desc: 'Commence physical hands-on lab sessions, access online lecture notes on the student portal, and embark on your tech career!',
    },
  ];

  return (
    <div className="space-y-16 pb-24">
      {/* Header */}
      <section className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <span className="text-xs uppercase font-bold text-emerald-400 bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
            Selection Journey
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            10-Step Admission Journey
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            A transparent, merit-driven admissions workflow designed to identify motivated youth in District Rahim Yar Khan and prepare them for modern digital careers.
          </p>
        </div>
      </section>

      {/* Step by Step Timeline */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {steps.map((st, idx) => {
            const Icon = st.icon;
            return (
              <div
                key={st.num}
                className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs hover:border-emerald-300 transition-all flex flex-col sm:flex-row items-start gap-5 group"
              >
                {/* Step Number & Icon */}
                <div className="flex sm:flex-col items-center gap-3 shrink-0">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold group-hover:bg-emerald-600 group-hover:text-white transition-colors shadow-2xs">
                    <Icon className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-black text-slate-400 tracking-wider">
                    STEP {st.num}
                  </span>
                </div>

                {/* Content */}
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {st.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {st.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Bottom */}
        <div className="mt-12 text-center p-8 bg-emerald-50 rounded-2xl border border-emerald-100 space-y-4">
          <h3 className="text-lg font-bold text-slate-900">Ready to Take Step 01?</h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
            Registration is completely free and takes less than 3 minutes to complete.
          </p>
          <Link
            to="/apply"
            className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm rounded-xl shadow-md transition-colors"
          >
            Start Online Registration Now
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
