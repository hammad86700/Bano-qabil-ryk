import React, { useState, useEffect } from 'react';
import {
  Users,
  Search,
  Printer,
  GraduationCap,
  Mail,
  Phone,
  QrCode,
  ShieldCheck,
  Building,
} from 'lucide-react';
import { dbService } from '../../services/dbService';
import type { Student, Course, Batch } from '../../types/database';

export const StudentDirectoryPage: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [batches, setBatches] = useState<Batch[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('all');

  // ID Card Modal
  const [idCardStudent, setIdCardStudent] = useState<Student | null>(null);

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    const [stList, cList, bList] = await Promise.all([
      dbService.getStudents(),
      dbService.getCourses(false),
      dbService.getBatches(),
    ]);
    setStudents(stList);
    setCourses(cList);
    setBatches(bList);
  };

  const filtered = students.filter((s) => {
    const matchSearch =
      s.full_name.toLowerCase().includes(search.toLowerCase()) ||
      s.student_id.toLowerCase().includes(search.toLowerCase()) ||
      (s.email && s.email.toLowerCase().includes(search.toLowerCase()));

    const matchCourse = selectedCourse === 'all' || s.current_course_id === selectedCourse;
    return matchSearch && matchCourse;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Student Information Directory
          </h1>
          <p className="text-xs text-slate-500">
            Enrolled student profiles, batch affiliations, attendance statistics, and student ID cards.
          </p>
        </div>

        <span className="px-3.5 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 font-bold text-xs border border-emerald-200 w-fit">
          Total Enrolled: {students.length} Students
        </span>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by student name, ID..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none text-slate-700"
          >
            <option value="all">All Courses</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Students Data Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 border-b border-slate-200 font-bold text-slate-700 uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3 px-4">Student ID</th>
                <th className="py-3 px-4">Full Name</th>
                <th className="py-3 px-4">IT Course</th>
                <th className="py-3 px-4">Batch</th>
                <th className="py-3 px-4">Attendance %</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((st) => (
                <tr key={st.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-slate-900">
                    {st.student_id}
                  </td>
                  <td className="py-3 px-4">
                    <strong className="text-slate-800 block">{st.full_name}</strong>
                    <span className="text-[11px] text-slate-400">S/D/O {st.father_name}</span>
                  </td>
                  <td className="py-3 px-4 font-medium text-slate-700">
                    {st.current_course_name}
                  </td>
                  <td className="py-3 px-4 font-mono text-slate-500 text-[11px]">
                    {st.current_batch_name || 'Batch 01'}
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-bold text-emerald-700">
                      {st.attendance_percentage}%
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {st.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => setIdCardStudent(st)}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-slate-700 font-semibold rounded-lg text-xs transition-colors"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      ID Card
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Student ID Card Modal */}
      {idCardStudent && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 space-y-5 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-2 border-b">
              <h3 className="text-sm font-bold text-slate-900">Student Identity Card</h3>
              <button onClick={() => setIdCardStudent(null)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>

            {/* Printable ID Card Container */}
            <div className="bg-gradient-to-tr from-slate-900 via-slate-800 to-slate-900 text-white rounded-2xl p-5 space-y-4 border border-slate-700 shadow-md">
              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black tracking-tight text-white leading-tight">BANO QABIL</h4>
                    <p className="text-[9px] text-emerald-400 font-bold uppercase">Rahim Yar Khan</p>
                  </div>
                </div>
                <span className="text-[9px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded">
                  STUDENT
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-xl bg-slate-700 border-2 border-emerald-500/40 flex items-center justify-center text-white font-bold text-lg shrink-0">
                  {idCardStudent.full_name.charAt(0)}
                </div>
                <div className="space-y-0.5 min-w-0">
                  <h5 className="text-sm font-bold text-white truncate">{idCardStudent.full_name}</h5>
                  <p className="text-[11px] text-slate-300">S/D/O {idCardStudent.father_name}</p>
                  <p className="text-[10px] text-emerald-400 font-bold font-mono">
                    {idCardStudent.student_id}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-700/80 text-[10px] text-slate-300 space-y-0.5">
                <p><strong>Course:</strong> {idCardStudent.current_course_name}</p>
                <p><strong>Campus:</strong> Main Campus, Railway Road, RYK</p>
                <p><strong>Valid:</strong> Session 2026-2027</p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-700/80 text-[9px] text-slate-400">
                <span>Official Authorized Pass</span>
                <span className="font-mono text-emerald-400 font-bold">BQ-VERIFIED</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIdCardStudent(null)}
                className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs text-slate-600"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-xs"
              >
                <Printer className="w-3.5 h-3.5" />
                Print ID Card
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
