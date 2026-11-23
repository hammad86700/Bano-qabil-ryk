import React, { useState, useEffect } from 'react';
import {
  FileText,
  Download,
  Printer,
  Calendar,
  Users,
  Award,
  DollarSign,
  Building,
  CheckCircle,
} from 'lucide-react';
import { dbService } from '../../services/dbService';
import type { Application, Student, Payment, Course } from '../../types/database';

export const ReportsPage: React.FC = () => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    const load = async () => {
      const [apps, stList, payList, cList] = await Promise.all([
        dbService.getApplications(),
        dbService.getStudents(),
        dbService.getPayments(),
        dbService.getCourses(false),
      ]);
      setApplications(apps);
      setStudents(stList);
      setPayments(payList);
      setCourses(cList);
    };
    load();
  }, []);

  const exportCSV = (filename: string, rows: string[][]) => {
    const processRow = (row: string[]) =>
      row.map((val) => `"${val.replace(/"/g, '""')}"`).join(',');

    const csvContent =
      'data:text/csv;charset=utf-8,' + rows.map(processRow).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportApplications = () => {
    const headers = [
      'Reference Number',
      'Full Name',
      'Father Name',
      'CNIC',
      'Course Preference',
      'Tehsil',
      'District',
      'Contact',
      'Status',
      'Date Submitted',
    ];
    const data = applications.map((a) => [
      a.reference_number,
      a.full_name,
      a.father_name,
      a.cnic_number,
      a.first_preference_course_name || 'Course',
      a.tehsil,
      a.district,
      a.mobile_number,
      a.status,
      a.created_at,
    ]);
    exportCSV('bano_qabil_ryk_applications.csv', [headers, ...data]);
  };

  const handleExportStudents = () => {
    const headers = [
      'Student ID',
      'Full Name',
      'Father Name',
      'Course',
      'Batch',
      'Enrollment Date',
      'Attendance %',
      'Status',
    ];
    const data = students.map((s) => [
      s.student_id,
      s.full_name,
      s.father_name || '',
      s.current_course_name || '',
      s.current_batch_name || '',
      s.enrollment_date,
      `${s.attendance_percentage}%`,
      s.status,
    ]);
    exportCSV('bano_qabil_ryk_students.csv', [headers, ...data]);
  };

  const handleExportFinancials = () => {
    const headers = [
      'Receipt #',
      'Student Name',
      'Amount (PKR)',
      'Payment Method',
      'Bank / Branch',
      'Transaction Ref',
      'Date',
      'Status',
    ];
    const data = payments.map((p) => [
      p.receipt_number,
      p.student_name || '',
      p.amount.toString(),
      p.payment_method,
      p.bank_name || '',
      p.transaction_reference || '',
      p.payment_date,
      p.status,
    ]);
    exportCSV('bano_qabil_ryk_financials.csv', [headers, ...data]);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Institutional Reports & Data Export
          </h1>
          <p className="text-xs text-slate-500">
            Generate verifiable institutional reports and export formatted CSV data for administration analysis.
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 text-white font-bold text-xs rounded-xl shadow-xs"
        >
          <Printer className="w-4 h-4" />
          Print Institutional Summary
        </button>
      </div>

      {/* Export Options Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Applications Scrutiny Report</h3>
            <p className="text-xs text-slate-500 mt-1">
              Complete applicant roster with course preferences, CNIC, tehsils, and current workflow status.
            </p>
          </div>
          <button
            onClick={handleExportApplications}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Export Applications CSV ({applications.length})
          </button>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Enrolled Students Report</h3>
            <p className="text-xs text-slate-500 mt-1">
              Student IDs, assigned batches, attendance rates, and active academic progress.
            </p>
          </div>
          <button
            onClick={handleExportStudents}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Export Students CSV ({students.length})
          </button>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
            <DollarSign className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Financial Deposits & Receipts</h3>
            <p className="text-xs text-slate-500 mt-1">
              Bank transfers, receipt IDs, verification stamps, and refundable security transactions.
            </p>
          </div>
          <button
            onClick={handleExportFinancials}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Export Financials CSV ({payments.length})
          </button>
        </div>
      </div>
    </div>
  );
};
