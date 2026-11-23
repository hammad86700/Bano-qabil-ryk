import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  Calendar,
  CheckCircle2,
  Clock,
  BookOpen,
  Award,
  UploadCloud,
  FileText,
  Download,
  AlertCircle,
  ExternalLink,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import { dbService } from '../../services/dbService';
import { useAuth } from '../../context/AuthContext';
import type {
  Student,
  Batch,
  Course,
  StudyMaterial,
  Assignment,
  ExaminationResult,
  Certificate,
} from '../../types/database';

export const StudentDashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [student, setStudent] = useState<Student | null>(null);
  const [batch, setBatch] = useState<Batch | null>(null);
  const [course, setCourse] = useState<Course | null>(null);
  const [materials, setMaterials] = useState<StudyMaterial[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [results, setResults] = useState<ExaminationResult[]>([]);
  const [certificate, setCertificate] = useState<Certificate | null>(null);

  // Submit Assignment State
  const [selectedAsg, setSelectedAsg] = useState<Assignment | null>(null);
  const [submissionUrl, setSubmissionUrl] = useState('');
  const [submissionNotes, setSubmissionNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    loadStudentPortal();
  }, [user]);

  const loadStudentPortal = async () => {
    const students = await dbService.getStudents();
    // Match current logged in user or default to first student
    const current =
      students.find((s) => s.email.toLowerCase() === user?.email.toLowerCase()) ||
      students[0];
    setStudent(current);

    if (current) {
      const [batches, courses, mats, asgs, resList, certs] = await Promise.all([
        dbService.getBatches(),
        dbService.getCourses(false),
        dbService.getMaterials(current.current_course_id),
        dbService.getAssignments(current.current_batch_id),
        dbService.getResults(undefined, current.id),
        dbService.getCertificates(),
      ]);

      const myBatch = batches.find((b) => b.id === current.current_batch_id) || batches[0];
      const myCourse = courses.find((c) => c.id === current.current_course_id) || courses[0];
      const myCert = certs.find((c) => c.student_id === current.id);

      setBatch(myBatch);
      setCourse(myCourse);
      setMaterials(mats);
      setAssignments(asgs);
      setResults(resList);
      setCertificate(myCert || null);
    }
  };

  const handleSubmitAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAsg || !submissionUrl.trim() || !student) return;
    setSubmitting(true);

    try {
      await dbService.submitAssignment({
        assignment_id: selectedAsg.id,
        student_id: student.id,
        submission_url: submissionUrl,
        submission_notes: submissionNotes,
      });

      setSubmitSuccess(true);
      setSelectedAsg(null);
      setSubmissionUrl('');
      setSubmissionNotes('');
      setTimeout(() => setSubmitSuccess(false), 4000);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Student Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-600 flex items-center justify-center text-white text-2xl font-bold shadow-md">
              <GraduationCap className="w-9 h-9" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs bg-emerald-500/20 text-emerald-400 font-bold px-2.5 py-0.5 rounded-full">
                  Verified Student
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  ID: {student?.student_id || 'BQ-ST-2026-001'}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {student?.full_name || user?.fullName || 'Hamza Farooq'}
              </h1>
              <p className="text-xs text-slate-300">
                Course: <strong className="text-white">{course?.name}</strong> • Rahim Yar Khan Main Campus
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-3.5 bg-slate-800/80 rounded-2xl border border-slate-700 text-center">
              <span className="text-[11px] text-slate-400 block">Attendance Rate</span>
              <strong className="text-xl font-extrabold text-emerald-400">
                {student?.attendance_percentage || 94.5}%
              </strong>
            </div>

            <div className="p-3.5 bg-slate-800/80 rounded-2xl border border-slate-700 text-center">
              <span className="text-[11px] text-slate-400 block">Academic Status</span>
              <strong className="text-xl font-extrabold text-blue-400">
                {student?.status || 'Active'}
              </strong>
            </div>
          </div>
        </div>
      </div>

      {submitSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          Assignment submitted successfully for instructor evaluation!
        </div>
      )}

      {/* Class Schedule & Timetable Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-emerald-600" />
          Batch Class Timetable
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 bg-slate-50 rounded-xl space-y-1">
            <span className="text-slate-400 block">Assigned Batch:</span>
            <strong className="text-slate-900 text-sm block">{batch?.name}</strong>
            <span className="text-slate-500 font-mono">{batch?.batch_code}</span>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl space-y-1">
            <span className="text-slate-400 block">Weekly Schedule:</span>
            <strong className="text-slate-900 text-sm block">{batch?.class_timings}</strong>
            <span className="text-slate-500">Days: Monday, Wednesday, Friday</span>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl space-y-1">
            <span className="text-slate-400 block">Campus Lab:</span>
            <strong className="text-slate-900 text-sm block">Lab 02, Main Campus RYK</strong>
            <span className="text-slate-500">Railway Road, Rahim Yar Khan</span>
          </div>
        </div>
      </div>

      {/* Grid: Study Materials & Assignments */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Study Materials */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b pb-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-emerald-600" />
              Download Study Materials ({materials.length})
            </h2>
          </div>

          <div className="space-y-3">
            {materials.map((m) => (
              <div
                key={m.id}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between gap-3 text-xs"
              >
                <div>
                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                    {m.resource_type}
                  </span>
                  <strong className="text-slate-900 block mt-1">{m.title}</strong>
                  <p className="text-slate-500 text-[11px]">{m.description}</p>
                </div>

                <a
                  href={m.file_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg text-xs font-semibold text-slate-700 shadow-2xs"
                >
                  <Download className="w-3.5 h-3.5 text-emerald-600" />
                  Download
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Assignments & Submissions */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b pb-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-600" />
              Course Assignments ({assignments.length})
            </h2>
          </div>

          <div className="space-y-3">
            {assignments.map((asg) => (
              <div
                key={asg.id}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-2 text-xs"
              >
                <div className="flex items-center justify-between">
                  <strong className="text-slate-900 text-sm">{asg.title}</strong>
                  <span className="text-[11px] text-slate-500 font-bold">
                    Marks: {asg.total_marks}
                  </span>
                </div>
                <p className="text-slate-600 text-[11px] leading-relaxed">{asg.description}</p>
                <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-[11px]">
                  <span className="text-slate-400">Due: {new Date(asg.due_date).toLocaleDateString()}</span>
                  <button
                    onClick={() => setSelectedAsg(asg)}
                    className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg transition-colors"
                  >
                    Submit Project
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Examination Results Section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Award className="w-4 h-4 text-emerald-600" />
          Published Academic Results
        </h2>

        {results.length === 0 ? (
          <p className="text-xs text-slate-400 py-3">No examination results published yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {results.map((r) => (
              <div
                key={r.id}
                className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200 space-y-2 text-xs"
              >
                <div className="flex items-center justify-between">
                  <strong className="text-slate-900 text-sm">Final Assessment</strong>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white font-bold text-xs">
                    Grade {r.grade}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600">
                  <span>Score: {r.obtained_marks} / 100 ({r.percentage}%)</span>
                  <span className="text-emerald-700 font-bold">Status: Passed</span>
                </div>
                {r.remarks && (
                  <p className="text-slate-500 text-[11px] pt-1 border-t border-emerald-200">
                    Instructor Remarks: {r.remarks}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Verified Certificate Section */}
      {certificate && (
        <div className="bg-white rounded-2xl border-2 border-emerald-300 p-6 sm:p-8 shadow-lg space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <div>
                <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider block">
                  Official Completion Credential
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  Certificate of Completion
                </h3>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs text-slate-400 block">Verification Code:</span>
              <strong className="text-sm font-mono font-bold text-slate-900 block">
                {certificate.verification_code}
              </strong>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-400 block">Course Name:</span>
              <strong className="text-slate-900 text-sm block">{certificate.course_name}</strong>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-400 block">Certificate ID:</span>
              <strong className="text-slate-900 text-sm block">{certificate.certificate_number}</strong>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-slate-500">Issued by Bano Qabil Rahim Yar Khan</span>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save Certificate
            </button>
          </div>
        </div>
      )}

      {/* Modal: Submit Assignment */}
      {selectedAsg && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between pb-2 border-b">
              <h3 className="text-base font-bold text-slate-900">Submit: {selectedAsg.title}</h3>
              <button onClick={() => setSelectedAsg(null)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <form onSubmit={handleSubmitAssignment} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  Project GitHub / Live Preview URL *
                </label>
                <input
                  type="url"
                  required
                  value={submissionUrl}
                  onChange={(e) => setSubmissionUrl(e.target.value)}
                  placeholder="https://github.com/username/project-repo"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  Submission Notes for Instructor
                </label>
                <textarea
                  rows={3}
                  value={submissionNotes}
                  onChange={(e) => setSubmissionNotes(e.target.value)}
                  placeholder="Describe your implementation features..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedAsg(null)}
                  className="px-3 py-1.5 border rounded-lg text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-1.5 bg-emerald-600 text-white font-bold rounded-lg"
                >
                  {submitting ? 'Submitting...' : 'Upload Submission'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
