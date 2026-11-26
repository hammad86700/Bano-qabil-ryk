import React, { useState } from 'react';
import {
  ShieldCheck,
  Search,
  Award,
  AlertCircle,
  Calendar,
  CheckCircle,
  XCircle,
  QrCode,
  GraduationCap,
} from 'lucide-react';
import { dbService } from '../../services/dbService';
import type { Certificate } from '../../types/database';

export const VerifyCertificatePage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [certificate, setCertificate] = useState<Certificate | null>(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setSearched(true);

    try {
      const found = await dbService.verifyCertificate(query);
      setCertificate(found);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-12 pb-24">
      {/* Banner */}
      <section className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-14 px-4">
        <div className="max-w-7xl mx-auto text-center space-y-3">
          <span className="text-xs uppercase font-bold text-emerald-400 bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
            Credential Verification
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Verify Bano Qabil Certificate
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            Official public verification portal for employers, universities, and partners to authenticate graduates of Bano Qabil Rahim Yar Khan.
          </p>
        </div>
      </section>

      {/* Verification Query Form */}
      <section className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xs space-y-5">
          <form onSubmit={handleVerify} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Certificate Number or Verification QR Code *
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  required
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. BQ-RYK-CERT-2026-0001 or BQ7A91F2"
                  className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800 dark:text-slate-100 uppercase placeholder-slate-400 dark:placeholder-slate-500"
                />
              </div>
              <p className="text-[11px] text-slate-400 dark:text-slate-500">
                The 8-character verification code or certificate ID printed on the bottom right of the issued credential.
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm rounded-xl transition-colors shadow-xs"
            >
              <ShieldCheck className="w-4 h-4" />
              {loading ? 'Authenticating...' : 'Verify Credential'}
            </button>
          </form>
        </div>
      </section>

      {/* Verification Result */}
      {searched && (
        <section className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          {certificate ? (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-emerald-300 dark:border-emerald-700 shadow-xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-bold shrink-0">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider block">
                    Verified Authentic Certificate
                  </span>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    Bano Qabil Rahim Yar Khan
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl">
                  <span className="text-slate-400 dark:text-slate-500 block mb-0.5">Student Name:</span>
                  <strong className="text-slate-900 dark:text-white text-sm block">{certificate.student_name}</strong>
                  <span className="text-slate-500 dark:text-slate-400">S/D/O {certificate.father_name}</span>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl">
                  <span className="text-slate-400 dark:text-slate-500 block mb-0.5">IT Course Completed:</span>
                  <strong className="text-slate-900 dark:text-white text-sm block text-emerald-700 dark:text-emerald-400">
                    {certificate.course_name}
                  </strong>
                  <span className="text-slate-500 dark:text-slate-400">Grade: {certificate.grade}</span>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl">
                  <span className="text-slate-400 dark:text-slate-500 block mb-0.5">Certificate Number:</span>
                  <strong className="text-slate-900 dark:text-white text-xs block">{certificate.certificate_number}</strong>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl">
                  <span className="text-slate-400 dark:text-slate-500 block mb-0.5">Issue Date:</span>
                  <strong className="text-slate-900 dark:text-white text-xs block">
                    {new Date(certificate.issue_date).toLocaleDateString(undefined, {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </strong>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  This credential was officially issued by Bano Qabil Rahim Yar Khan upon successful completion of curriculum criteria and project evaluation.
                </span>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-rose-200 p-8 text-center space-y-3 shadow-xs">
              <XCircle className="w-12 h-12 text-rose-500 mx-auto" />
              <h3 className="text-base font-bold text-slate-900">Certificate Not Found</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                No active certificate matching this number or code was found in the Bano Qabil Rahim Yar Khan registry. Please check for typing mistakes.
              </p>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
