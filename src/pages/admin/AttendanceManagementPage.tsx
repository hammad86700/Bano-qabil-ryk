import React, { useState, useEffect } from 'react';
import {
  CheckSquare,
  Calendar,
  Users,
  Save,
  CheckCircle,
  XCircle,
  Clock,
  Printer,
  Sparkles,
} from 'lucide-react';
import { dbService } from '../../services/dbService';
import type { Batch, Student, AttendanceRecord, AttendanceStatus } from '../../types/database';

export const AttendanceManagementPage: React.FC = () => {
  const [batches, setBatches] = useState<Batch[]>([]);
  const [selectedBatchId, setSelectedBatchId] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [students, setStudents] = useState<Student[]>([]);
  const [attendanceMap, setAttendanceMap] = useState<Record<string, AttendanceStatus>>({});
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const load = async () => {
      const [bList, stList] = await Promise.all([
        dbService.getBatches(),
        dbService.getStudents(),
      ]);
      setBatches(bList);
      setStudents(stList);
      if (bList.length > 0) {
        setSelectedBatchId(bList[0].id);
      }
    };
    load();
  }, []);

  useEffect(() => {
    const loadBatchAttendance = async () => {
      if (!selectedBatchId || !date) return;
      const records = await dbService.getBatchAttendance(selectedBatchId, date);
      const map: Record<string, AttendanceStatus> = {};
      records.forEach((r) => {
        map[r.student_id] = r.status;
      });
      setAttendanceMap(map);
      setSuccess(false);
    };
    loadBatchAttendance();
  }, [selectedBatchId, date]);

  const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
    setAttendanceMap((prev) => ({
      ...prev,
      [studentId]: status,
    }));
  };

  const handleMarkAll = (status: AttendanceStatus) => {
    const map: Record<string, AttendanceStatus> = {};
    students.forEach((s) => {
      map[s.id] = status;
    });
    setAttendanceMap(map);
  };

  const handleSave = async () => {
    if (!selectedBatchId || !date) return;
    setSaving(true);

    try {
      const records: AttendanceRecord[] = students.map((s) => ({
        id: `att-${s.id}-${date}`,
        class_session_id: `ses-${selectedBatchId}-${date}`,
        student_id: s.id,
        student_name: s.full_name,
        status: attendanceMap[s.id] || 'Present',
        recorded_at: new Date().toISOString(),
      }));

      await dbService.saveBatchAttendance(selectedBatchId, date, records);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 4000);
    } finally {
      setSaving(false);
    }
  };

  const selectedBatch = batches.find((b) => b.id === selectedBatchId);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Class Attendance Management
          </h1>
          <p className="text-xs text-slate-500">
            Mark daily attendance for enrolled students and compute compliance percentage.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-xs rounded-xl transition-colors shadow-2xs"
          >
            <Printer className="w-3.5 h-3.5" />
            Print Roll Call Sheet
          </button>
        </div>
      </div>

      {/* Control Bar: Select Batch & Date */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full md:w-auto">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">Select Batch</label>
            <select
              value={selectedBatchId}
              onChange={(e) => setSelectedBatchId(e.target.value)}
              className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none text-slate-800 font-medium"
            >
              {batches.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name} ({b.batch_code})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">Class Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none text-slate-800"
            />
          </div>
        </div>

        {/* Quick Mark Actions */}
        <div className="flex items-center gap-2 w-full md:w-auto justify-end">
          <button
            type="button"
            onClick={() => handleMarkAll('Present')}
            className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold rounded-lg transition-colors"
          >
            Mark All Present
          </button>
          <button
            type="button"
            onClick={() => handleMarkAll('Absent')}
            className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-800 text-xs font-semibold rounded-lg transition-colors"
          >
            Mark All Absent
          </button>
        </div>
      </div>

      {success && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-bold flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          Attendance records for {selectedBatch?.name} on {date} successfully saved!
        </div>
      )}

      {/* Student Attendance Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 border-b border-slate-200 font-bold text-slate-700 uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3 px-4">Student ID</th>
                <th className="py-3 px-4">Student Name</th>
                <th className="py-3 px-4">Father Name</th>
                <th className="py-3 px-4">Historical %</th>
                <th className="py-3 px-4 text-center">Mark Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.map((st) => {
                const currentStatus = attendanceMap[st.id] || 'Present';
                return (
                  <tr key={st.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-slate-900">
                      {st.student_id}
                    </td>
                    <td className="py-3 px-4 font-bold text-slate-800">{st.full_name}</td>
                    <td className="py-3 px-4 text-slate-500">{st.father_name}</td>
                    <td className="py-3 px-4">
                      <span className="font-bold text-emerald-700">
                        {st.attendance_percentage}%
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-center gap-1.5">
                        {(['Present', 'Absent', 'Late', 'Excused'] as AttendanceStatus[]).map(
                          (statusOption) => (
                            <button
                              key={statusOption}
                              type="button"
                              onClick={() => handleStatusChange(st.id, statusOption)}
                              className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all ${
                                currentStatus === statusOption
                                  ? statusOption === 'Present'
                                    ? 'bg-emerald-600 text-white shadow-2xs'
                                    : statusOption === 'Absent'
                                    ? 'bg-rose-600 text-white shadow-2xs'
                                    : statusOption === 'Late'
                                    ? 'bg-amber-600 text-white shadow-2xs'
                                    : 'bg-indigo-600 text-white shadow-2xs'
                                  : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                              }`}
                            >
                              {statusOption}
                            </button>
                          )
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Footer Save Button */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end">
          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving Attendance...' : 'Save Attendance Records'}
          </button>
        </div>
      </div>
    </div>
  );
};
