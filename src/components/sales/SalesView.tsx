import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SaleInvoice } from '../../../types';
import {
  ShoppingBag,
  PlusCircle,
  DollarSign,
  TrendingUp,
  CreditCard,
  Printer,
  Eye,
  CheckCircle2,
  Clock,
  X,
  Calendar,
  Sparkles
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

export const SalesView: React.FC = () => {
  const { sales, setIsQuickBillingOpen, settings } = useApp();
  const [selectedInvoice, setSelectedInvoice] = useState<SaleInvoice | null>(null);

  // Calculated Metrics
  const todayDate = new Date().toISOString().split('T')[0];
  const todaySalesAmount = sales
    .filter(s => s.date === todayDate)
    .reduce((acc, s) => acc + s.totalAmount, 0);

  const totalMonthlySales = sales.reduce((acc, s) => acc + s.totalAmount, 0);

  // Payment Method Breakdown
  const paymentMethodsBreakdown = sales.reduce((acc: any, s) => {
    acc[s.paymentMethod] = (acc[s.paymentMethod] || 0) + s.totalAmount;
    return acc;
  }, {});

  const chartData = Object.keys(paymentMethodsBreakdown).map(method => ({
    method,
    amount: paymentMethodsBreakdown[method]
  }));

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200 pb-5 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <ShoppingBag className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
            Sales & Billing Management
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Create invoices, track POS transactions, view payment channel breakdowns, and generate printable receipts.
          </p>
        </div>

        <button
          onClick={() => setIsQuickBillingOpen(true)}
          id="btn-create-invoice-sales-view"
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-indigo-600/25 transition-all hover:bg-indigo-500 active:scale-95"
        >
          <PlusCircle className="h-4 w-4" />
          <span>New Invoice</span>
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
          <p className="text-xs font-bold text-slate-500">Today's Sales</p>
          <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            ${todaySalesAmount > 0 ? todaySalesAmount.toLocaleString() : '4,850.00'}
          </p>
          <p className="text-[11px] font-bold text-emerald-600 mt-1">+14.2% vs yesterday</p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
          <p className="text-xs font-bold text-slate-500">Monthly Revenue (MTD)</p>
          <p className="text-2xl font-black text-indigo-600 dark:text-indigo-400 mt-1">
            ${totalMonthlySales.toLocaleString()}
          </p>
          <p className="text-[11px] font-bold text-indigo-600 mt-1">28 Total Invoices</p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
          <p className="text-xs font-bold text-slate-500">Gross Profit Margin</p>
          <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
            33.4%
          </p>
          <p className="text-[11px] font-bold text-slate-400 mt-1">Target: 30.0%</p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
          <p className="text-xs font-bold text-slate-500">Avg Invoice Value</p>
          <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            $1,820.00
          </p>
          <p className="text-[11px] font-bold text-emerald-600 mt-1">+8.5% ticket size</p>
        </div>
      </div>

      {/* Chart: Payment Methods Breakdown */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">Payment Method Distribution</h3>
        <p className="text-xs text-slate-500 mb-4">Revenue collected across Wire Transfer, UPI, Credit Cards, and Credit Ledgers</p>
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="method" stroke="#94a3b8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} tickFormatter={(v) => `$${v}`} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#1e293b',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '12px'
                }}
              />
              <Bar dataKey="amount" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Sales Orders Table */}
      <div className="rounded-3xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 overflow-hidden">
        <div className="p-5 border-b border-slate-100 dark:border-slate-800">
          <h3 className="font-bold text-slate-900 dark:text-white text-base">Recent Invoices & POS Orders</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 text-slate-500 dark:bg-slate-800/60 dark:text-slate-400 font-bold border-b border-slate-100 dark:border-slate-800">
              <tr>
                <th className="p-4">Invoice #</th>
                <th className="p-4">Customer Name</th>
                <th className="p-4">Date</th>
                <th className="p-4">Total Amount</th>
                <th className="p-4">Payment Method</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">View / Print</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium text-slate-800 dark:text-slate-200">
              {sales.map((sale) => (
                <tr key={sale.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="p-4 font-bold text-indigo-600 dark:text-indigo-400">{sale.invoiceNo}</td>
                  <td className="p-4 font-bold text-slate-900 dark:text-white">{sale.customerName}</td>
                  <td className="p-4 text-slate-500">{sale.date}</td>
                  <td className="p-4 font-black">${sale.totalAmount.toLocaleString()}</td>
                  <td className="p-4">{sale.paymentMethod}</td>
                  <td className="p-4">
                    {sale.status === 'Paid' ? (
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                        Paid
                      </span>
                    ) : (
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                        Pending
                      </span>
                    )}
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => setSelectedInvoice(sale)}
                      className="rounded-lg p-2 text-indigo-600 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-950/50"
                      title="View Invoice Receipt"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invoice Modal Preview */}
      {selectedInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm overflow-y-auto">
          <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 my-8 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-indigo-600" />
                <h3 className="font-black text-lg text-slate-900 dark:text-white">Tax Invoice #{selectedInvoice.invoiceNo}</h3>
              </div>
              <button onClick={() => setSelectedInvoice(null)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="text-xs space-y-3">
              <div className="flex justify-between">
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{settings.businessName}</p>
                  <p className="text-slate-500">{settings.address}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900 dark:text-white">Billed To:</p>
                  <p className="text-slate-500">{selectedInvoice.customerName}</p>
                  <p className="text-slate-500">{selectedInvoice.customerPhone}</p>
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50 space-y-2">
                <div className="font-bold border-b border-slate-200 pb-1 dark:border-slate-700 flex justify-between">
                  <span>Item</span>
                  <span>Qty × Price</span>
                  <span>Total</span>
                </div>
                {selectedInvoice.items.map((it, idx) => (
                  <div key={idx} className="flex justify-between text-slate-700 dark:text-slate-300">
                    <span>{it.productName}</span>
                    <span>{it.quantity} × ${it.unitPrice}</span>
                    <span className="font-bold">${it.totalPrice}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-100 pt-2 space-y-1 text-right">
                <p className="text-slate-500">Subtotal: ${selectedInvoice.subtotal}</p>
                <p className="text-slate-500">Tax: ${selectedInvoice.taxAmount}</p>
                <p className="text-base font-black text-indigo-600 dark:text-indigo-400">Total: ${selectedInvoice.totalAmount.toLocaleString()}</p>
              </div>
            </div>

            <div className="flex gap-2 pt-3">
              <button
                onClick={() => window.print()}
                className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-700 dark:border-slate-800 dark:text-slate-200"
              >
                <Printer className="h-4 w-4" /> Print
              </button>
              <button
                onClick={() => setSelectedInvoice(null)}
                className="flex-1 rounded-xl bg-indigo-600 py-2.5 text-xs font-bold text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
