import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  CreditCard,
  Search,
  Filter,
  Send,
  MessageSquare,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  ShieldAlert,
  Calendar,
  Sparkles,
  DollarSign
} from 'lucide-react';

export const CreditLedgerView: React.FC = () => {
  const { ledger, recordLedgerPayment, sendPaymentReminder, globalSearchQuery } = useApp();

  const [search, setSearch] = useState(globalSearchQuery || '');
  const [filterRisk, setFilterRisk] = useState<string>('all');
  const [payingLedgerId, setPayingLedgerId] = useState<string | null>(null);
  const [paymentAmount, setPaymentAmount] = useState<number>(1000);
  const [paymentMethod, setPaymentMethod] = useState<string>('Bank Transfer');
  const [notificationMsg, setNotificationMsg] = useState<string | null>(null);

  const filteredLedger = ledger.filter(item => {
    const query = search.toLowerCase();
    const matchesSearch = item.customerName.toLowerCase().includes(query) ||
                          item.invoiceNo.toLowerCase().includes(query) ||
                          item.customerPhone.includes(query);
    const matchesRisk = filterRisk === 'all' || item.aiRiskLevel.toLowerCase() === filterRisk.toLowerCase();
    return matchesSearch && matchesRisk;
  });

  const totalOutstanding = ledger.reduce((acc, l) => acc + l.pendingAmount, 0);
  const totalOverdue = ledger
    .filter(l => l.pendingAmount > 0 && new Date(l.dueDate) < new Date())
    .reduce((acc, l) => acc + l.pendingAmount, 0);

  const handleSendReminder = (ledgerId: string, type: 'email' | 'whatsapp') => {
    const res = sendPaymentReminder(ledgerId, type);
    if (res.whatsappUrl) {
      window.open(res.whatsappUrl, '_blank');
    } else if (res.message) {
      setNotificationMsg(res.message);
      setTimeout(() => setNotificationMsg(null), 3500);
    }
  };

  const handleRecordPaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (payingLedgerId && paymentAmount > 0) {
      recordLedgerPayment(payingLedgerId, paymentAmount, paymentMethod);
      setPayingLedgerId(null);
      setNotificationMsg('Payment successfully recorded into Credit Ledger!');
      setTimeout(() => setNotificationMsg(null), 3000);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200 pb-5 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <CreditCard className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
            Credit Ledger & Receivables
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Monitor credit balances, AI risk levels, collection timelines, and 1-click WhatsApp payment reminders.
          </p>
        </div>
      </div>

      {/* Notification Toast */}
      {notificationMsg && (
        <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-xs font-bold text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300 animate-fadeIn">
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          <span>{notificationMsg}</span>
        </div>
      )}

      {/* Metrics Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
          <p className="text-xs font-bold text-slate-500">Total Pending Receivables</p>
          <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">${totalOutstanding.toLocaleString()}</p>
        </div>

        <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-5 dark:border-rose-900/40 dark:bg-rose-950/20 shadow-sm">
          <p className="text-xs font-bold text-rose-700 dark:text-rose-400">Overdue Outstanding</p>
          <p className="text-2xl font-black text-rose-900 dark:text-rose-200 mt-1">${totalOverdue.toLocaleString()}</p>
        </div>

        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5 dark:border-indigo-900/40 dark:bg-indigo-950/20 shadow-sm">
          <p className="text-xs font-bold text-indigo-700 dark:text-indigo-300">Average DSO (Days Sales Outstanding)</p>
          <p className="text-2xl font-black text-indigo-900 dark:text-indigo-200 mt-1">18.4 Days</p>
        </div>
      </div>

      {/* Filter & Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search invoice #, customer name, phone..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-xs font-medium text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100"
          />
        </div>

        <div className="flex items-center gap-2 text-xs">
          <Filter className="h-4 w-4 text-slate-400" />
          <select
            value={filterRisk}
            onChange={(e) => setFilterRisk(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white p-2 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-200"
          >
            <option value="all">All AI Risk Levels</option>
            <option value="high">High Risk Only</option>
            <option value="medium">Medium Risk</option>
            <option value="low">Low Risk</option>
          </select>
        </div>
      </div>

      {/* Ledger Desktop Table */}
      <div className="rounded-3xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 text-slate-500 dark:bg-slate-800/60 dark:text-slate-400 font-bold border-b border-slate-100 dark:border-slate-800">
              <tr>
                <th className="p-4">Customer & Invoice</th>
                <th className="p-4">Due Date</th>
                <th className="p-4">Due Amount</th>
                <th className="p-4">Paid</th>
                <th className="p-4">Pending</th>
                <th className="p-4">AI Credit Risk</th>
                <th className="p-4 text-right">Action & Reminders</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium text-slate-800 dark:text-slate-200">
              {filteredLedger.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400">
                    No ledger entries found.
                  </td>
                </tr>
              ) : (
                filteredLedger.map((item) => {
                  const isOverdue = new Date(item.dueDate) < new Date() && item.pendingAmount > 0;

                  return (
                    <tr key={item.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="p-4">
                        <p className="font-bold text-slate-900 dark:text-white text-sm">{item.customerName}</p>
                        <p className="text-[11px] text-slate-500 font-semibold mt-0.5">
                          Inv: <span className="text-indigo-600 dark:text-indigo-400">{item.invoiceNo}</span> • {item.customerPhone}
                        </p>
                      </td>

                      <td className="p-4">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-slate-400" />
                          <span className={`font-semibold ${isOverdue ? 'text-rose-600 font-bold' : ''}`}>
                            {item.dueDate}
                          </span>
                        </div>
                        {isOverdue && (
                          <span className="mt-0.5 inline-block text-[9px] font-bold text-rose-600 uppercase">
                            OVERDUE
                          </span>
                        )}
                      </td>

                      <td className="p-4 font-bold">${item.dueAmount.toLocaleString()}</td>
                      <td className="p-4 text-emerald-600 font-bold">${item.paidAmount.toLocaleString()}</td>
                      <td className="p-4 text-rose-600 font-bold">${item.pendingAmount.toLocaleString()}</td>

                      <td className="p-4">
                        {item.aiRiskLevel === 'High' && (
                          <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[10px] font-bold text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                            High Risk ({item.aiRiskScore}%)
                          </span>
                        )}
                        {item.aiRiskLevel === 'Medium' && (
                          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                            Medium ({item.aiRiskScore}%)
                          </span>
                        )}
                        {item.aiRiskLevel === 'Low' && (
                          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                            Low Risk ({item.aiRiskScore}%)
                          </span>
                        )}
                      </td>

                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleSendReminder(item.id, 'whatsapp')}
                            id={`btn-wa-reminder-${item.id}`}
                            className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-500"
                            title="Send pre-populated WhatsApp reminder"
                          >
                            <MessageSquare className="h-3.5 w-3.5" />
                            <span>WhatsApp</span>
                          </button>

                          <button
                            onClick={() => handleSendReminder(item.id, 'email')}
                            id={`btn-email-reminder-${item.id}`}
                            className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-200"
                          >
                            <Send className="h-3.5 w-3.5 text-indigo-600" />
                            <span>Email</span>
                          </button>

                          {item.pendingAmount > 0 && (
                            <button
                              onClick={() => {
                                setPayingLedgerId(item.id);
                                setPaymentAmount(item.pendingAmount);
                              }}
                              className="rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-500"
                            >
                              Collect
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Record Payment Modal */}
      {payingLedgerId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Record Customer Payment</h3>
            <p className="text-xs text-slate-500 mt-0.5">Update ledger balance for collected cash or wire</p>

            <form onSubmit={handleRecordPaymentSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Amount Collected ($)
                </label>
                <input
                  type="number"
                  min={1}
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-bold text-slate-900 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Payment Method
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-semibold text-slate-900 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100"
                >
                  <option value="Bank Transfer">Bank Transfer / Wire</option>
                  <option value="UPI">UPI / Digital QR</option>
                  <option value="Credit Card">Credit Card</option>
                  <option value="Cash">Cash Handover</option>
                </select>
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setPayingLedgerId(null)}
                  className="flex-1 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-700 dark:border-slate-800 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-emerald-600 py-2.5 text-xs font-bold text-white shadow-md hover:bg-emerald-500"
                >
                  Record Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
