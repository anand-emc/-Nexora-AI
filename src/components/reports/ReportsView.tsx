import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  FileText,
  Download,
  Calendar,
  DollarSign,
  TrendingUp,
  Package,
  Users,
  BarChart2,
  PieChart as PieChartIcon,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';

const MONTHLY_REVENUE_DATA = [
  { month: 'Jan', revenue: 110000, profit: 34000, expenses: 22000 },
  { month: 'Feb', revenue: 125000, profit: 39000, expenses: 24000 },
  { month: 'Mar', revenue: 118000, profit: 36000, expenses: 21000 },
  { month: 'Apr', revenue: 132000, profit: 42000, expenses: 25000 },
  { month: 'May', revenue: 140000, profit: 45000, expenses: 27000 },
  { month: 'Jun', revenue: 148900, profit: 48200, expenses: 28450 },
];

const CATEGORY_DISTRIBUTION = [
  { name: 'Electronics & Hardware', value: 45, color: '#6366f1' },
  { name: 'Industrial Components', value: 25, color: '#10b981' },
  { name: 'Network Networking', value: 18, color: '#f59e0b' },
  { name: 'Services & Support', value: 12, color: '#8b5cf6' },
];

export const ReportsView: React.FC = () => {
  const { settings } = useApp();
  const [timeframe, setTimeframe] = useState<'Daily' | 'Weekly' | 'Monthly' | 'Yearly'>('Monthly');
  const [exportNotification, setExportNotification] = useState<string | null>(null);

  const handleExport = (type: 'PDF' | 'Excel') => {
    setExportNotification(`Exporting ${timeframe} Business Analytics Report as ${type}...`);
    setTimeout(() => {
      setExportNotification(`Successfully downloaded ${timeframe}_Report_${new Date().toISOString().split('T')[0]}.${type.toLowerCase() === 'pdf' ? 'pdf' : 'xlsx'}`);
      setTimeout(() => setExportNotification(null), 4000);
    }, 1200);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200 pb-5 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <BarChart2 className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
            Executive Reports & Analytics
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Export comprehensive financial summaries, profitability statements, and inventory category breakdowns.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleExport('PDF')}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-200"
          >
            <Download className="h-4 w-4 text-indigo-600" />
            <span>Export PDF</span>
          </button>
          <button
            onClick={() => handleExport('Excel')}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-500"
          >
            <FileText className="h-4 w-4" />
            <span>Export Excel</span>
          </button>
        </div>
      </div>

      {/* Export Notification Toast */}
      {exportNotification && (
        <div className="flex items-center gap-3 rounded-2xl border border-indigo-200 bg-indigo-50 p-4 text-xs font-bold text-indigo-900 dark:border-indigo-900/50 dark:bg-indigo-950/40 dark:text-indigo-300">
          <CheckCircle2 className="h-5 w-5 text-indigo-600" />
          <span>{exportNotification}</span>
        </div>
      )}

      {/* Timeframe Selector Bar */}
      <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
        <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Select Reporting Timeframe:</span>
        <div className="flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800 text-xs font-bold">
          {(['Daily', 'Weekly', 'Monthly', 'Yearly'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTimeframe(t)}
              className={`rounded-lg px-4 py-1.5 transition-all ${
                timeframe === t
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Summary KPI Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
          <p className="text-xs font-bold text-slate-500">Total Gross Revenue</p>
          <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">$773,900.00</p>
          <p className="text-[11px] font-bold text-emerald-600 mt-1">+18.4% YoY</p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
          <p className="text-xs font-bold text-slate-500">Net Profit</p>
          <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">$251,200.00</p>
          <p className="text-[11px] font-bold text-emerald-600 mt-1">32.4% Net Margin</p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
          <p className="text-xs font-bold text-slate-500">Operating Expenses</p>
          <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">$142,450.00</p>
          <p className="text-[11px] font-bold text-slate-400 mt-1">Controlled variance</p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
          <p className="text-xs font-bold text-slate-500">Total Active Accounts</p>
          <p className="text-2xl font-black text-indigo-600 dark:text-indigo-400 mt-1">1,420</p>
          <p className="text-[11px] font-bold text-indigo-600 mt-1">94% repeat rate</p>
        </div>
      </div>

      {/* Multi-Chart Analytics Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Revenue vs Profit Chart */}
        <div className="lg:col-span-2 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">Monthly Revenue vs Net Profit</h3>
          <p className="text-xs text-slate-500 mb-4">Historical growth curve across 6 consecutive months</p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MONTHLY_REVENUE_DATA}>
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#1e293b',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="revenue" fill="#6366f1" radius={[6, 6, 0, 0]} name="Revenue" />
                <Bar dataKey="profit" fill="#10b981" radius={[6, 6, 0, 0]} name="Net Profit" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown Pie Chart */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">Revenue by Category</h3>
          <p className="text-xs text-slate-500 mb-4">Percentage contribution per sector</p>

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={CATEGORY_DISTRIBUTION}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {CATEGORY_DISTRIBUTION.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-2 space-y-1.5 text-xs">
            {CATEGORY_DISTRIBUTION.map((cat, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                  <span className="text-slate-700 dark:text-slate-300 font-medium">{cat.name}</span>
                </div>
                <span className="font-bold text-slate-900 dark:text-white">{cat.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
