import React, { useState, useEffect } from 'react';
import {
  Search,
  Filter,
  CheckCircle2,
  Clock,
  UserCheck,
  XCircle,
  AlertCircle,
  FileText,
  Eye,
  Calendar,
  MessageSquare,
  ShieldCheck,
  Download,
  Users,
} from 'lucide-react';
import { dbService } from '../../services/dbService';
import { useAuth } from '../../context/AuthContext';
import type { Application, Course, ApplicationStatus } from '../../types/database';

export const ApplicationsQueuePage: React.FC = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState<Application[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  // Selected Detail Modal
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [newStatus, setNewStatus] = useState<ApplicationStatus>('Submitted');
  const [statusNote, setStatusNote] = useState('');
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [apps, cList] = await Promise.all([
        dbService.getApplications(),
        dbService.getCourses(false),
      ]);
      setApplications(apps);
      setCourses(cList);
    } finally {
      setLoading(false);
    }
  };

  const filteredApps = applications.filter((app) => {
    const matchSearch =
      app.full_name.toLowerCase().includes(search.toLowerCase()) ||
      app.reference_number.toLowerCase().includes(search.toLowerCase()) ||
      app.cnic_number.includes(search) ||
      app.mobile_number.includes(search);

    const matchCourse =
      selectedCourse === 'all' || app.first_preference_course_id === selectedCourse;

    const matchStatus = selectedStatus === 'all' || app.status === selectedStatus;

    return matchSearch && matchCourse && matchStatus;
  });

  const handleOpenDetail = (app: Application) => {
    setSelectedApp(app);
    setNewStatus(app.status);
    setStatusNote('');
  };

  const handleUpdateStatus = async () => {
    if (!selectedApp) return;
    setUpdating(true);

    try {
      const updated = await dbService.updateApplicationStatus(
        selectedApp.id,
        newStatus,
        user?.fullName || 'Admission Officer',
        statusNote
      );

      if (updated) {
        setSelectedApp(updated);
        await loadData();
      }
    } finally {
      setUpdating(false);
    }
  };

  const getStatusBadge = (st: string) => {
    switch (st) {
      case 'Submitted':
        return 'bg-blue-100 text-blue-800';
      case 'Under Review':
        return 'bg-amber-100 text-amber-800';
      case 'Documents Verified':
        return 'bg-indigo-100 text-indigo-800';
      case 'Test Scheduled':
      case 'Interview Scheduled':
        return 'bg-purple-100 text-purple-800';
      case 'Selected':
      case 'Enrolled':
        return 'bg-emerald-100 text-emerald-800';
      case 'Waitlisted':
        return 'bg-yellow-100 text-yellow-800';
      case 'Rejected':
        return 'bg-rose-100 text-rose-800';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  const statuses: ApplicationStatus[] = [
    'Submitted',
    'Under Review',
    'Documents Required',
    'Documents Verified',
    'Eligible',
    'Test Scheduled',
    'Test Completed',
    'Interview Scheduled',
    'Selected',
    'Waitlisted',
    'Rejected',
    'Enrollment Pending',
    'Enrolled',
    'Withdrawn',
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Admissions Application Processing Queue
          </h1>
          <p className="text-xs text-slate-500">
            Review, verify documents, schedule entrance tests, and manage enrollment workflows.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 font-semibold text-xs border border-emerald-200">
            Total Applications: {applications.length}
          </span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by student name, CNIC, reference number (e.g. BQ-RYK-2026-00001)..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
            />
          </div>

          <div className="md:col-span-4">
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none text-slate-700"
            >
              <option value="all">All IT Tracks</option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none text-slate-700"
            >
              <option value="all">All Statuses</option>
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Applications Data Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 border-b border-slate-200 font-bold text-slate-700 uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3 px-4">Ref Number</th>
                <th className="py-3 px-4">Applicant</th>
                <th className="py-3 px-4">Course</th>
                <th className="py-3 px-4">Tehsil</th>
                <th className="py-3 px-4">Submission Date</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredApps.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-slate-400">
                    No applications match the search/filter criteria.
                  </td>
                </tr>
              ) : (
                filteredApps.map((app) => (
                  <tr key={app.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-slate-900">
                      {app.reference_number}
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-800">{app.full_name}</div>
                      <div className="text-[11px] text-slate-400">
                        CNIC: {app.cnic_number} • {app.mobile_number}
                      </div>
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-700">
                      {app.first_preference_course_name || 'IT Course'}
                    </td>
                    <td className="py-3 px-4">{app.tehsil}</td>
                    <td className="py-3 px-4 text-slate-500">
                      {new Date(app.created_at).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full font-bold text-[10px] ${getStatusBadge(
                          app.status
                        )}`}
                      >
                        {app.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => handleOpenDetail(app)}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-lg font-semibold transition-colors text-xs"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Process
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* DETAIL & STATUS WORKFLOW MODAL */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto border border-slate-200">
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-100">
              <div>
                <span className="text-[11px] text-emerald-700 font-bold uppercase tracking-wider block">
                  Application Scrutiny & Review
                </span>
                <h2 className="text-xl font-extrabold text-slate-900">
                  {selectedApp.full_name}
                </h2>
                <p className="text-xs text-slate-400 font-mono">
                  Ref: {selectedApp.reference_number} • CNIC: {selectedApp.cnic_number}
                </p>
              </div>

              <button
                onClick={() => setSelectedApp(null)}
                className="text-slate-400 hover:text-slate-600 text-lg font-bold"
              >
                ✕
              </button>
            </div>

            {/* Applicant Details Grid */}
            <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div>
                <span className="text-slate-400 block">Father's Name:</span>
                <strong className="text-slate-800">{selectedApp.father_name}</strong>
              </div>
              <div>
                <span className="text-slate-400 block">Contact:</span>
                <strong className="text-slate-800">{selectedApp.mobile_number} ({selectedApp.email})</strong>
              </div>
              <div>
                <span className="text-slate-400 block">Tehsil & District:</span>
                <strong className="text-slate-800">{selectedApp.tehsil}, {selectedApp.district}</strong>
              </div>
              <div>
                <span className="text-slate-400 block">Highest Qualification:</span>
                <strong className="text-slate-800">
                  {selectedApp.highest_qualification} ({selectedApp.obtained_marks}/{selectedApp.total_marks})
                </strong>
              </div>
              <div className="col-span-2 pt-2 border-t border-slate-200">
                <span className="text-emerald-700 block font-semibold">Course Applied:</span>
                <strong className="text-slate-900">{selectedApp.first_preference_course_name}</strong>
                <span className="text-slate-500 block text-[11px]">
                  Timing: {selectedApp.preferred_timing} • Address: {selectedApp.current_address}
                </span>
              </div>
            </div>

            {/* Workflow Action: Change Status & Add Officer Notes */}
            <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                Change Application Status & Add Audit Reason
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">New Status</label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as ApplicationStatus)}
                    className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 font-semibold"
                  >
                    {statuses.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">Audit / Officer Reason Note</label>
                  <input
                    type="text"
                    value={statusNote}
                    onChange={(e) => setStatusNote(e.target.value)}
                    placeholder="e.g. Documents verified against BISE record"
                    className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800"
                  />
                </div>
              </div>

              <button
                type="button"
                disabled={updating}
                onClick={handleUpdateStatus}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition-colors shadow-xs"
              >
                {updating ? 'Updating Status...' : 'Apply Status Update & Record Audit History'}
              </button>
            </div>

            {/* Application Processing History Timeline */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-emerald-600" />
                Status Change History
              </h4>
              <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                {selectedApp.history && selectedApp.history.length > 0 ? (
                  selectedApp.history.map((h, i) => (
                    <div
                      key={h.id || i}
                      className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-xs flex items-start justify-between"
                    >
                      <div>
                        <span className="font-bold text-slate-800">{h.new_status}</span>
                        {h.reason_note && <p className="text-slate-500 text-[11px]">{h.reason_note}</p>}
                        <span className="text-[10px] text-slate-400">By: {h.changed_by || 'Staff'}</span>
                      </div>
                      <span className="text-[10px] text-slate-400">
                        {new Date(h.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-400">No status updates yet.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
