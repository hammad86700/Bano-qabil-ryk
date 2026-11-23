import React, { useState, useEffect } from 'react';
import {
  UserCheck,
  BookOpen,
  Calendar,
  CheckSquare,
  FileText,
  Upload,
  Plus,
  Clock,
  Award,
  CheckCircle,
} from 'lucide-react';
import { dbService } from '../../services/dbService';
import { useAuth } from '../../context/AuthContext';
import type { Batch, StudyMaterial, Assignment, AssignmentSubmission } from '../../types/database';

export const TeacherDashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [batches, setBatches] = useState<Batch[]>([]);
  const [selectedBatch, setSelectedBatch] = useState<Batch | null>(null);
  const [materials, setMaterials] = useState<StudyMaterial[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [submissions, setSubmissions] = useState<AssignmentSubmission[]>([]);

  // Modals
  const [isMatModalOpen, setIsMatModalOpen] = useState(false);
  const [isAsgModalOpen, setIsAsgModalOpen] = useState(false);

  // New Material Fields
  const [matTitle, setMatTitle] = useState('');
  const [matDesc, setMatDesc] = useState('');
  const [matType, setMatType] = useState<'PDF' | 'Document' | 'Presentation' | 'Link'>('PDF');
  const [matUrl, setMatUrl] = useState('');

  // New Assignment Fields
  const [asgTitle, setAsgTitle] = useState('');
  const [asgDesc, setAsgDesc] = useState('');
  const [asgMarks, setAsgMarks] = useState(50);
  const [asgDueDate, setAsgDueDate] = useState('');

  useEffect(() => {
    loadTeacherData();
  }, [user]);

  const loadTeacherData = async () => {
    const allBatches = await dbService.getBatches();
    setBatches(allBatches);
    if (allBatches.length > 0) {
      setSelectedBatch(allBatches[0]);
      const [mats, asgs] = await Promise.all([
        dbService.getMaterials(undefined, allBatches[0].id),
        dbService.getAssignments(allBatches[0].id),
      ]);
      setMaterials(mats);
      setAssignments(asgs);
      if (asgs.length > 0) {
        const subs = await dbService.getSubmissions(asgs[0].id);
        setSubmissions(subs);
      }
    }
  };

  const handleUploadMaterial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBatch || !matTitle.trim()) return;

    await dbService.saveMaterial({
      batch_id: selectedBatch.id,
      course_id: selectedBatch.course_id,
      title: matTitle,
      description: matDesc,
      resource_type: matType,
      file_url: matUrl || 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      uploaded_by: user?.fullName || 'Teacher',
    });

    setIsMatModalOpen(false);
    setMatTitle('');
    setMatDesc('');
    setMatUrl('');
    const updated = await dbService.getMaterials(undefined, selectedBatch.id);
    setMaterials(updated);
  };

  const handleCreateAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBatch || !asgTitle.trim()) return;

    await dbService.saveAssignment({
      batch_id: selectedBatch.id,
      title: asgTitle,
      description: asgDesc,
      total_marks: Number(asgMarks),
      due_date: asgDueDate || new Date(Date.now() + 7 * 86400000).toISOString(),
      created_by: user?.fullName || 'Teacher',
    });

    setIsAsgModalOpen(false);
    setAsgTitle('');
    setAsgDesc('');
    const updated = await dbService.getAssignments(selectedBatch.id);
    setAssignments(updated);
  };

  return (
    <div className="space-y-8">
      {/* Teacher Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
            Faculty Portal • Rahim Yar Khan
          </span>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-1">
            Teacher / Instructor Workspace
          </h1>
          <p className="text-xs text-slate-500">
            Welcome back, <strong>{user?.fullName || 'Engr. Zeeshan Ali'}</strong>. Manage assigned classes, lectures, and assignments.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMatModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors"
          >
            <Upload className="w-3.5 h-3.5" />
            Upload Study Material
          </button>
          <button
            onClick={() => setIsAsgModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Create Assignment
          </button>
        </div>
      </div>

      {/* Batch Selector Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-500">Active Batch:</span>
          <select
            value={selectedBatch?.id || ''}
            onChange={(e) => {
              const b = batches.find((item) => item.id === e.target.value);
              setSelectedBatch(b || null);
            }}
            className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none font-bold text-slate-800"
          >
            {batches.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name} ({b.class_timings})
              </option>
            ))}
          </select>
        </div>

        <span className="text-xs text-slate-500">
          Enrolled: <strong className="text-slate-800">{selectedBatch?.enrolled_count || 32} Students</strong>
        </span>
      </div>

      {/* Grid: Study Materials & Assignments */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Study Materials Box */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b pb-3">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-emerald-600" />
              Published Study Materials ({materials.length})
            </h2>
            <button
              onClick={() => setIsMatModalOpen(true)}
              className="text-xs text-emerald-700 font-bold hover:underline"
            >
              + Upload
            </button>
          </div>

          <div className="space-y-3">
            {materials.length === 0 ? (
              <p className="text-xs text-slate-400 py-4 text-center">No materials uploaded yet.</p>
            ) : (
              materials.map((m) => (
                <div
                  key={m.id}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex items-start justify-between gap-3 text-xs"
                >
                  <div>
                    <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                      {m.resource_type}
                    </span>
                    <strong className="text-slate-900 block mt-1">{m.title}</strong>
                    <p className="text-slate-500 text-[11px] mt-0.5">{m.description}</p>
                  </div>
                  <a
                    href={m.file_url}
                    target="_blank"
                    rel="noreferrer"
                    className="px-2.5 py-1 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg text-slate-700 font-semibold shrink-0"
                  >
                    View
                  </a>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Assignments Box */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b pb-3">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-600" />
              Assignments & Submissions ({assignments.length})
            </h2>
            <button
              onClick={() => setIsAsgModalOpen(true)}
              className="text-xs text-emerald-700 font-bold hover:underline"
            >
              + Create
            </button>
          </div>

          <div className="space-y-3">
            {assignments.length === 0 ? (
              <p className="text-xs text-slate-400 py-4 text-center">No assignments created yet.</p>
            ) : (
              assignments.map((asg) => (
                <div
                  key={asg.id}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <strong className="text-slate-900 text-sm">{asg.title}</strong>
                    <span className="text-[11px] text-slate-500 font-semibold">
                      Max Marks: {asg.total_marks}
                    </span>
                  </div>
                  <p className="text-slate-600 text-[11px] leading-relaxed">{asg.description}</p>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 text-[11px] text-slate-400">
                    <span>Due: {new Date(asg.due_date).toLocaleDateString()}</span>
                    <span className="text-emerald-700 font-bold">1 Submitted</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Modal: Upload Study Material */}
      {isMatModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between pb-2 border-b">
              <h3 className="text-base font-bold text-slate-900">Upload Study Material</h3>
              <button onClick={() => setIsMatModalOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <form onSubmit={handleUploadMaterial} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={matTitle}
                  onChange={(e) => setMatTitle(e.target.value)}
                  placeholder="e.g. Week 4 React Hooks Lecture Notes"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Resource Type</label>
                <select
                  value={matType}
                  onChange={(e) => setMatType(e.target.value as any)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                >
                  <option value="PDF">PDF Document</option>
                  <option value="Presentation">Slide Presentation</option>
                  <option value="Link">External Reference Link</option>
                </select>
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Resource URL / Attachment</label>
                <input
                  type="text"
                  value={matUrl}
                  onChange={(e) => setMatUrl(e.target.value)}
                  placeholder="https://example.com/slides.pdf"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Description</label>
                <textarea
                  rows={2}
                  value={matDesc}
                  onChange={(e) => setMatDesc(e.target.value)}
                  placeholder="Brief summary..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsMatModalOpen(false)}
                  className="px-3 py-1.5 border rounded-lg text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-emerald-600 text-white font-bold rounded-lg"
                >
                  Publish Material
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Create Assignment */}
      {isAsgModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between pb-2 border-b">
              <h3 className="text-base font-bold text-slate-900">Create Batch Assignment</h3>
              <button onClick={() => setIsAsgModalOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <form onSubmit={handleCreateAssignment} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Assignment Title *</label>
                <input
                  type="text"
                  required
                  value={asgTitle}
                  onChange={(e) => setAsgTitle(e.target.value)}
                  placeholder="e.g. Build an E-Commerce Cart in React"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Total Marks</label>
                <input
                  type="number"
                  value={asgMarks}
                  onChange={(e) => setAsgMarks(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Due Date</label>
                <input
                  type="date"
                  value={asgDueDate}
                  onChange={(e) => setAsgDueDate(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Instructions & Problem Statement</label>
                <textarea
                  rows={3}
                  required
                  value={asgDesc}
                  onChange={(e) => setAsgDesc(e.target.value)}
                  placeholder="Detail the deliverable and submission criteria..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAsgModalOpen(false)}
                  className="px-3 py-1.5 border rounded-lg text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-emerald-600 text-white font-bold rounded-lg"
                >
                  Assign to Batch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
