import React, { useState } from 'react';
import {
  Search,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileText,
  Printer,
  Calendar,
  ShieldCheck,
  Building,
  GraduationCap,
} from 'lucide-react';
import { dbService } from '../../services/dbService';
import type { Application } from '../../types/database';

export const TrackApplicationPage: React.FC = () => {
  const [referenceNumber, setReferenceNumber] = useState('');
  const [authKey, setAuthKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [application, setApplication] = useState<Application | null>(null);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState('');

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!referenceNumber.trim() || !authKey.trim()) return;

    setLoading(true);
    setError('');
    setSearched(true);

    try {
      const result = await dbService.trackApplication(referenceNumber, authKey);
      if (result) {
        setApplication(result);
      } else {
        setApplication(null);
        setError(
          'No matching application record found. Please verify your Reference Number (e.g. BQ-RYK-2026-00001) and CNIC / Mobile number digits.'
        );
      }
    } catch {
      setError('An error occurred while retrieving application records. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Submitted':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Under Review':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Documents Verified':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'Test Scheduled':
      case 'Interview Scheduled':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Selected':
      case 'Enrolled':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Waitlisted':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Rejected':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="space-y-12 pb-24">
      {/* Banner */}
      <section className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-14 px-4 no-print">
        <div className="max-w-7xl mx-auto text-center space-y-3">
          <span className="text-xs uppercase font-bold text-emerald-400 bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
            Applicant Portal
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Track Application Status
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            Check your admission status, document verification, entry test venue, and merit list placement securely.
          </p>
        </div>
      </section>

      {/* Verification Query Form */}
      <section className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 no-print">
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xs space-y-5">
          <form onSubmit={handleTrack} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Application Reference Number *
              </label>
              <input
                type="text"
                required
                value={referenceNumber}
                onChange={(e) => setReferenceNumber(e.target.value)}
                placeholder="e.g. BQ-RYK-2026-00001"
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800 dark:text-slate-100 uppercase placeholder-slate-400 dark:placeholder-slate-500"
              />
              <p className="text-[11px] text-slate-400 dark:text-slate-500">
                You received this reference code upon submitting your application form.
              </p>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                CNIC or Mobile Number Verification *
              </label>
              <input
                type="text"
                required
                value={authKey}
                onChange={(e) => setAuthKey(e.target.value)}
                placeholder="Enter CNIC (e.g. 31303-1234567-1) or Mobile digits"
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500"
              />
              <p className="text-[11px] text-slate-400 dark:text-slate-500">
                Required to protect student privacy and prevent unauthorized profile disclosure.
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm rounded-xl transition-colors shadow-xs"
            >
              <Search className="w-4 h-4" />
              {loading ? 'Verifying Records...' : 'Track My Application'}
            </button>
          </form>

          {error && (
            <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 flex items-start gap-3 text-xs text-rose-800 dark:text-rose-300">
              <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 mt-0.5 shrink-0" />
              <div>{error}</div>
            </div>
          )}
        </div>
      </section>

      {/* Results Display Area */}
      {application && (
        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg overflow-hidden">
            {/* Header with Print Receipt Option */}
            <div className="bg-slate-900 text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-semibold text-emerald-400">Official Application Record</span>
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                  {application.reference_number}
                </h2>
                <p className="text-xs text-slate-300">
                  Applied on {new Date(application.created_at).toLocaleDateString()} • Rahim Yar Khan Campus
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold rounded-xl border border-slate-700 transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / Download Receipt
                </button>
              </div>
            </div>

            {/* Current Status Highlight */}
            <div className="p-6 sm:p-8 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/60 dark:bg-slate-800/40">
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block">Current Status:</span>
                <span
                  className={`inline-block mt-1 px-3 py-1 rounded-full text-xs sm:text-sm font-bold border ${getStatusBadge(
                    application.status
                  )}`}
                >
                  {application.status}
                </span>
              </div>

              {application.staff_notes && (
                <div className="text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-3 rounded-xl max-w-md">
                  <strong className="text-slate-800 dark:text-slate-200 block mb-0.5">Admissions Desk Notice:</strong>
                  <span className="text-slate-600 dark:text-slate-300 whitespace-pre-line">{application.staff_notes}</span>
                </div>
              )}
            </div>

            {/* Applicant Bio & Course Details */}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-1">
                  <span className="text-slate-400 dark:text-slate-500 block">Applicant Name:</span>
                  <strong className="text-slate-900 dark:text-white text-sm block">{application.full_name}</strong>
                  <span className="text-slate-500 dark:text-slate-400">S/D/O {application.father_name}</span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-1">
                  <span className="text-slate-400 dark:text-slate-500 block">CNIC / Form-B:</span>
                  <strong className="text-slate-900 dark:text-white text-sm block">{application.cnic_number}</strong>
                  <span className="text-slate-500 dark:text-slate-400">District: {application.district}</span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-1">
                  <span className="text-slate-400 dark:text-slate-500 block">Preferred Course:</span>
                  <strong className="text-slate-900 dark:text-white text-sm block text-emerald-700 dark:text-emerald-400">
                    {application.first_preference_course_name || 'IT Course'}
                  </strong>
                  <span className="text-slate-500 dark:text-slate-400">Timing: {application.preferred_timing}</span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-1">
                  <span className="text-slate-400 dark:text-slate-500 block">Qualification:</span>
                  <strong className="text-slate-900 dark:text-white text-sm block">{application.highest_qualification}</strong>
                  <span className="text-slate-500 dark:text-slate-400">Marks: {application.obtained_marks} / {application.total_marks}</span>
                </div>
              </div>

              {/* Status Audit History Timeline */}
              <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  Application Processing History
                </h3>

                <div className="space-y-3">
                  {application.history && application.history.length > 0 ? (
                    application.history.map((h, i) => (
                      <div
                        key={h.id || i}
                        className="flex items-start gap-3 p-3 rounded-xl bg-slate-50/80 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                        <div className="flex-1 space-y-0.5">
                          <div className="flex items-center justify-between">
                            <strong className="text-slate-900 dark:text-white">{h.new_status}</strong>
                            <span className="text-[11px] text-slate-400 dark:text-slate-500">
                              {new Date(h.created_at).toLocaleString()}
                            </span>
                          </div>
                          {h.reason_note && (
                            <p className="text-slate-600 dark:text-slate-300 text-xs">{h.reason_note}</p>
                          )}
                          <span className="text-[10px] text-slate-400 dark:text-slate-500 block">By: {h.changed_by || 'Staff'}</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-slate-500 dark:text-slate-400">Application submitted and awaiting review.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
