import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  Users,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  XCircle,
  TrendingUp,
  Award,
  DollarSign,
  ArrowRight,
  ShieldCheck,
  Plus,
  Building,
  Sparkles,
} from 'lucide-react';
import { dbService } from '../../services/dbService';
import type {
  Application,
  Course,
  Student,
  Batch,
  AuditLog,
  Certificate,
} from '../../types/database';

export const AdminDashboardPage: React.FC = () => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [batches, setBatches] = useState<Batch[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [apps, cList, stList, bList, logs, certs] = await Promise.all([
          dbService.getApplications(),
          dbService.getCourses(false),
          dbService.getStudents(),
          dbService.getBatches(),
          dbService.getAuditLogs(),
          dbService.getCertificates(),
        ]);
        setApplications(apps);
        setCourses(cList);
        setStudents(stList);
        setBatches(bList);
        setAuditLogs(logs.slice(0, 5));
        setCertificates(certs);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const pendingApps = applications.filter(
    (a) => a.status === 'Submitted' || a.status === 'Under Review' || a.status === 'Documents Required'
  );
  const selectedApps = applications.filter((a) => a.status === 'Selected' || a.status === 'Enrolled');
  const rejectedApps = applications.filter((a) => a.status === 'Rejected');

  // Breakdown by course
  const courseCounts: Record<string, number> = {};
  applications.forEach((a) => {
    const cName = a.first_preference_course_name || 'IT Course';
    courseCounts[cName] = (courseCounts[cName] || 0) + 1;
  });

  // Breakdown by tehsil
  const tehsilCounts: Record<string, number> = {};
  applications.forEach((a) => {
    const t = a.tehsil || 'Rahim Yar Khan';
    tehsilCounts[t] = (tehsilCounts[t] || 0) + 1;
  });

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            Rahim Yar Khan Control Center
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Institutional Management Dashboard
          </h1>
          <p className="text-xs text-slate-500">
            Real-time live database analytics, admissions status, and academic progress across District RYK.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/admin/courses"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add New Course
          </Link>
          <Link
            to="/admin/applications"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors"
          >
            <FileText className="w-4 h-4" />
            Review Applications
          </Link>
        </div>
      </div>

      {/* Overview Stat Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-[11px] font-semibold text-slate-500">Total Applications</span>
          <p className="text-2xl font-extrabold text-slate-900">{applications.length}</p>
          <span className="text-[10px] text-blue-600 font-bold block">100% Verified DB Records</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-[11px] font-semibold text-slate-500">Pending Review</span>
          <p className="text-2xl font-extrabold text-amber-600">{pendingApps.length}</p>
          <span className="text-[10px] text-amber-700 block">Requires scrutiny</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-[11px] font-semibold text-slate-500">Selected / Enrolled</span>
          <p className="text-2xl font-extrabold text-emerald-600">{selectedApps.length}</p>
          <span className="text-[10px] text-emerald-700 block">Merit approved</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-[11px] font-semibold text-slate-500">Active Students</span>
          <p className="text-2xl font-extrabold text-indigo-600">{students.length}</p>
          <span className="text-[10px] text-indigo-700 block">Enrolled in batches</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-[11px] font-semibold text-slate-500">Active IT Tracks</span>
          <p className="text-2xl font-extrabold text-slate-800">{courses.length}</p>
          <span className="text-[10px] text-slate-500 block">Catalog published</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-[11px] font-semibold text-slate-500">Ongoing Batches</span>
          <p className="text-2xl font-extrabold text-teal-600">{batches.length}</p>
          <span className="text-[10px] text-teal-700 block">Physical lab classes</span>
        </div>
      </div>

      {/* Analytics & Distribution Visualizations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Course-wise Applications Breakdown */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Application Distribution by IT Track
              </h2>
              <p className="text-[11px] text-slate-500">Applicant interest across course specializations</p>
            </div>
            <Link to="/admin/courses" className="text-xs text-emerald-700 font-semibold hover:underline">
              View Courses →
            </Link>
          </div>

          <div className="space-y-3.5">
            {Object.entries(courseCounts).map(([courseName, count]) => {
              const total = Math.max(applications.length, 1);
              const percentage = Math.round((count / total) * 100);
              return (
                <div key={courseName} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800">{courseName}</span>
                    <span className="text-slate-500 font-mono">
                      {count} ({percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-emerald-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tehsil Demographic Distribution */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                District Rahim Yar Khan Breakdown
              </h2>
              <p className="text-[11px] text-slate-500">Tehsil-wise applicant representation</p>
            </div>
            <span className="text-[11px] font-bold text-slate-400">Tehsils</span>
          </div>

          <div className="space-y-3">
            {['Rahim Yar Khan', 'Sadiqabad', 'Khanpur', 'Liaquatpur'].map((tName) => {
              const count = tehsilCounts[tName] || 0;
              const total = Math.max(applications.length, 1);
              const pct = Math.round((count / total) * 100);
              return (
                <div key={tName} className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <strong className="text-slate-800">Tehsil {tName}</strong>
                    <span className="text-slate-600 font-mono font-bold">{count} Applicants</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-teal-600 h-1.5 rounded-full"
                      style={{ width: `${Math.max(pct, 5)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Grid: Recent Activity & Quick Navigation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Audit Activity */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Recent Security & Audit Logs
          </h2>
          <div className="space-y-2.5">
            {auditLogs.map((log) => (
              <div
                key={log.id}
                className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs flex items-start justify-between gap-4"
              >
                <div>
                  <strong className="text-slate-800 font-mono">{log.action}</strong>
                  <p className="text-[11px] text-slate-500">
                    Table: {log.entity_table} {log.user_email && `• By: ${log.user_email}`}
                  </p>
                </div>
                <span className="text-[10px] text-slate-400 font-mono shrink-0">
                  {new Date(log.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Admin Modules */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-sm font-bold text-slate-900">Direct Module Links</h2>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <Link
              to="/admin/batches"
              className="p-3 bg-slate-50 hover:bg-emerald-50 border border-slate-200 rounded-xl transition-colors font-semibold text-slate-800 block"
            >
              📅 Manage Batches
            </Link>
            <Link
              to="/admin/attendance"
              className="p-3 bg-slate-50 hover:bg-emerald-50 border border-slate-200 rounded-xl transition-colors font-semibold text-slate-800 block"
            >
              ✓ Attendance Registry
            </Link>
            <Link
              to="/admin/payments"
              className="p-3 bg-slate-50 hover:bg-emerald-50 border border-slate-200 rounded-xl transition-colors font-semibold text-slate-800 block"
            >
              💰 Fees & Deposits
            </Link>
            <Link
              to="/admin/cms"
              className="p-3 bg-slate-50 hover:bg-emerald-50 border border-slate-200 rounded-xl transition-colors font-semibold text-slate-800 block"
            >
              🌐 Website CMS
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
