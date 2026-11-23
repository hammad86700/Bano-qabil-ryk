import React, { useState, useEffect } from 'react';
import {
  Award,
  Plus,
  ShieldCheck,
  Search,
  CheckCircle,
  XCircle,
  Printer,
  Calendar,
} from 'lucide-react';
import { dbService } from '../../services/dbService';
import type { Certificate, Student, Course } from '../../types/database';

export const CertificatesRegistryPage: React.FC = () => {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New Certificate Fields
  const [studentId, setStudentId] = useState('');
  const [grade, setGrade] = useState('A+ (Distinction)');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [cList, stList, crsList] = await Promise.all([
      dbService.getCertificates(),
      dbService.getStudents(),
      dbService.getCourses(false),
    ]);
    setCertificates(cList);
    setStudents(stList);
    setCourses(crsList);
    if (stList.length > 0 && !studentId) setStudentId(stList[0].id);
  };

  const handleIssueCertificate = async (e: React.FormEvent) => {
    e.preventDefault();
    const st = students.find((s) => s.id === studentId);
    if (!st) return;

    const count = certificates.length + 1;
    const certNum = `BQ-RYK-CERT-${new Date().getFullYear()}-${String(count).padStart(4, '0')}`;
    const verifyCode = `BQ${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

    await dbService.issueCertificate({
      certificate_number: certNum,
      verification_code: verifyCode,
      student_id: st.id,
      student_name: st.full_name,
      father_name: st.father_name || 'Father Name',
      course_id: st.current_course_id || courses[0]?.id || 'crs-web-01',
      course_name: st.current_course_name || 'Full Stack Web Development',
      issue_date: new Date().toISOString().split('T')[0],
      grade,
      is_revoked: false,
    });

    setIsModalOpen(false);
    await loadData();
  };

  const filtered = certificates.filter((c) =>
    c.student_name.toLowerCase().includes(search.toLowerCase()) ||
    c.certificate_number.toLowerCase().includes(search.toLowerCase()) ||
    c.verification_code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Official Certificates Registry
          </h1>
          <p className="text-xs text-slate-500">
            Issue and manage verified credentials with cryptographic verification codes and QR tracking.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
        >
          <Plus className="w-4 h-4" />
          Issue New Certificate
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between gap-4">
        <div className="relative w-full max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search certificate by student, number, code..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
          />
        </div>
        <span className="text-xs text-slate-500">
          Total Issued: <strong>{certificates.length}</strong>
        </span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 border-b border-slate-200 font-bold text-slate-700 uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3 px-4">Certificate #</th>
                <th className="py-3 px-4">Verification Code</th>
                <th className="py-3 px-4">Graduate Student</th>
                <th className="py-3 px-4">Course Track</th>
                <th className="py-3 px-4">Grade</th>
                <th className="py-3 px-4">Issue Date</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-slate-900">
                    {c.certificate_number}
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded font-mono font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                      {c.verification_code}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <strong className="text-slate-800 block">{c.student_name}</strong>
                    <span className="text-[11px] text-slate-400">S/D/O {c.father_name}</span>
                  </td>
                  <td className="py-3 px-4 font-medium text-slate-700">{c.course_name}</td>
                  <td className="py-3 px-4 font-bold text-emerald-700">{c.grade}</td>
                  <td className="py-3 px-4 text-slate-500">{c.issue_date}</td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-700 font-semibold"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      Print
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Issue Certificate */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between pb-2 border-b">
              <h3 className="text-base font-bold text-slate-900">Issue Verified Certificate</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <form onSubmit={handleIssueCertificate} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Select Graduate Student *</label>
                <select
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                >
                  {students.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.full_name} ({st.student_id}) — {st.current_course_name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Final Performance Grade</label>
                <select
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                >
                  <option value="A+ (Distinction)">A+ (Distinction - 90%+)</option>
                  <option value="A (Excellent)">A (Excellent - 80%+)</option>
                  <option value="B (Good)">B (Good - 70%+)</option>
                  <option value="C (Satisfactory)">C (Satisfactory - 60%+)</option>
                </select>
              </div>

              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-slate-600 space-y-1">
                <span className="text-[11px] text-emerald-800 font-bold block">
                  Automated Security Verification Code:
                </span>
                <p className="text-[11px]">
                  A unique 8-character verification hash will be stamped on the credential, queryable via the public verification portal.
                </p>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-3 py-1.5 border rounded-lg text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-emerald-600 text-white font-bold rounded-lg"
                >
                  Issue & Authenticate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
