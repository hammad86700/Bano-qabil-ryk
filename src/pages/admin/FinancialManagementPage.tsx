import React, { useState, useEffect } from 'react';
import {
  DollarSign,
  Plus,
  CheckCircle,
  Clock,
  RotateCcw,
  Search,
  Filter,
  FileText,
  Printer,
  ShieldCheck,
  Building,
} from 'lucide-react';
import { dbService } from '../../services/dbService';
import type { Payment, FeePolicy, PaymentStatus } from '../../types/database';

export const FinancialManagementPage: React.FC = () => {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [feePolicies, setFeePolicies] = useState<FeePolicy[]>([]);
  const [search, setSearch] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New Payment Fields
  const [studentName, setStudentName] = useState('');
  const [amount, setAmount] = useState(1000);
  const [method, setMethod] = useState<'Cash' | 'Bank_Transfer' | 'JazzCash' | 'EasyPaisa'>('Bank_Transfer');
  const [bankName, setBankName] = useState('Meezan Bank Ltd');
  const [trxRef, setTrxRef] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    loadFinances();
  }, []);

  const loadFinances = async () => {
    const [pList, fList] = await Promise.all([
      dbService.getPayments(),
      dbService.getFeePolicies(),
    ]);
    setPayments(pList);
    setFeePolicies(fList);
  };

  const handleCreatePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim()) return;

    await dbService.savePayment({
      student_name: studentName,
      amount: Number(amount),
      payment_method: method,
      bank_name: bankName,
      transaction_reference: trxRef || `TRX-${Date.now().toString().slice(-6)}`,
      status: 'Paid',
      accountant_notes: notes,
    });

    setIsModalOpen(false);
    setStudentName('');
    setTrxRef('');
    setNotes('');
    await loadFinances();
  };

  const handleUpdatePaymentStatus = async (paymentId: string, status: PaymentStatus) => {
    await dbService.savePayment({
      id: paymentId,
      status,
      verified_at: new Date().toISOString(),
    });
    await loadFinances();
  };

  const filtered = payments.filter((p) => {
    const matchSearch =
      (p.student_name && p.student_name.toLowerCase().includes(search.toLowerCase())) ||
      p.receipt_number.toLowerCase().includes(search.toLowerCase()) ||
      (p.transaction_reference && p.transaction_reference.toLowerCase().includes(search.toLowerCase()));

    const matchStatus = selectedStatus === 'all' || p.status === selectedStatus;
    return matchSearch && matchStatus;
  });

  const totalCollected = payments
    .filter((p) => p.status === 'Paid')
    .reduce((sum, p) => sum + p.amount, 0);

  const totalPending = payments
    .filter((p) => p.status === 'Pending_Verification')
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Financial & Security Deposit Management
          </h1>
          <p className="text-xs text-slate-500">
            Audit refundable lab deposits, tuition scholarship policies, and bank transfer verifications.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
        >
          <Plus className="w-4 h-4" />
          Record Deposit / Fee
        </button>
      </div>

      {/* Financial Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-xs text-slate-500 font-semibold block">Total Verified Deposits</span>
          <strong className="text-2xl font-extrabold text-slate-900">
            PKR {totalCollected.toLocaleString()}
          </strong>
          <span className="text-[11px] text-emerald-600 font-bold block">
            {payments.filter((p) => p.status === 'Paid').length} Completed Receipts
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-xs text-slate-500 font-semibold block">Pending Bank Verifications</span>
          <strong className="text-2xl font-extrabold text-amber-600">
            PKR {totalPending.toLocaleString()}
          </strong>
          <span className="text-[11px] text-amber-700 block">Requires slip review</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-xs text-slate-500 font-semibold block">Merit Tuition Policy</span>
          <strong className="text-2xl font-extrabold text-emerald-700">100% Free</strong>
          <span className="text-[11px] text-slate-400 block">Fully funded by community welfare</span>
        </div>
      </div>

      {/* Filter and Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by student, receipt, TRX..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none text-slate-700"
            >
              <option value="all">All Payment Statuses</option>
              <option value="Paid">Paid</option>
              <option value="Pending_Verification">Pending Verification</option>
              <option value="Refunded">Refunded</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 border-b border-slate-200 font-bold text-slate-700 uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3 px-4">Receipt #</th>
                <th className="py-3 px-4">Student Name</th>
                <th className="py-3 px-4">Method & Bank</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Transaction Ref</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((pay) => (
                <tr key={pay.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-slate-900">
                    {pay.receipt_number}
                  </td>
                  <td className="py-3 px-4 font-bold text-slate-800">{pay.student_name}</td>
                  <td className="py-3 px-4">
                    {pay.payment_method} {pay.bank_name && `(${pay.bank_name})`}
                  </td>
                  <td className="py-3 px-4 font-bold text-slate-900">
                    PKR {pay.amount.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 font-mono text-slate-500 text-[11px]">
                    {pay.transaction_reference || 'N/A'}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        pay.status === 'Paid'
                          ? 'bg-emerald-100 text-emerald-800'
                          : pay.status === 'Pending_Verification'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {pay.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right space-x-1.5">
                    {pay.status === 'Pending_Verification' && (
                      <button
                        onClick={() => handleUpdatePaymentStatus(pay.id, 'Paid')}
                        className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg text-xs"
                      >
                        Verify
                      </button>
                    )}
                    {pay.status === 'Paid' && (
                      <button
                        onClick={() => handleUpdatePaymentStatus(pay.id, 'Refunded')}
                        className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold rounded-lg text-xs"
                      >
                        Refund
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Record Payment */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between pb-2 border-b">
              <h3 className="text-base font-bold text-slate-900">Record Security Deposit / Fee</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <form onSubmit={handleCreatePayment} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Student Full Name *</label>
                <input
                  type="text"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="e.g. Fatima Zahra"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Amount (PKR) *</label>
                  <input
                    type="number"
                    required
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Payment Method</label>
                  <select
                    value={method}
                    onChange={(e) => setMethod(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="Bank_Transfer">Bank Transfer</option>
                    <option value="Cash">Cash at Campus</option>
                    <option value="JazzCash">JazzCash</option>
                    <option value="EasyPaisa">EasyPaisa</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Bank Name / Branch</label>
                <input
                  type="text"
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  placeholder="Meezan Bank Ltd - Rahim Yar Khan"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Transaction Ref / Slip Number</label>
                <input
                  type="text"
                  value={trxRef}
                  onChange={(e) => setTrxRef(e.target.value)}
                  placeholder="TRX-12345678"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Notes</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Refundable lab deposit..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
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
                  Save Record & Issue Receipt
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
