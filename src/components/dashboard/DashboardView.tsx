import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import {
  DollarSign,
  TrendingUp,
  CreditCard,
  AlertTriangle,
  Users,
  ShieldCheck,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  PlusCircle,
  FileText,
  MessageSquareText,
  CheckCircle2,
  Clock,
  ChevronRight,
  Zap
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';

const CHART_DATA_WEEKLY = [
  { day: 'Mon', revenue: 12400, profit: 4200, sales: 28 },
  { day: 'Tue', revenue: 15800, profit: 5400, sales: 34 },
  { day: 'Wed', revenue: 18200, profit: 6100, sales: 41 },
  { day: 'Thu', revenue: 14500, profit: 4800, sales: 31 },
  { day: 'Fri', revenue: 22100, profit: 7900, sales: 52 },
  { day: 'Sat', revenue: 19800, profit: 6800, sales: 44 },
  { day: 'Sun', revenue: 24500, profit: 8600, sales: 58 },
];

export const DashboardView: React.FC = () => {
  const { user, setActivePage } = useAuth();
  const {
    customers,
    inventory,
    sales,
    ledger,
    setIsQuickBillingOpen,
    sendPaymentReminder
  } = useApp();

  const [chartTimeframe, setChartTimeframe] = useState<'weekly' | 'monthly'>('monthly');
  const [activeTabChart, setActiveTabChart] = useState<'revenue' | 'profit' | 'sales'>('revenue');

  // Calculated Metrics
  const lowStockCount = inventory.filter(i => i.stock <= i.minStockLevel).length;
  const totalPendingPayments = ledger.reduce((acc, l) => acc + l.pendingAmount, 0);

  return (
    <div className="flex flex-col gap-6 pb-12">
      {/* Top Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
        {/* 1. Today's Revenue */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex justify-between items-start mb-2">
            <div className="p-2 bg-green-50 text-green-600 dark:bg-green-950/60 dark:text-green-400 rounded-lg">
              <DollarSign className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-green-600 dark:text-green-400">+12.5%</span>
          </div>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Today's Revenue</p>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">$42,850.00</h2>
        </div>

        {/* 2. Today's Profit */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex justify-between items-start mb-2">
            <div className="p-2 bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400 rounded-lg">
              <TrendingUp className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400">+4.2%</span>
          </div>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Today's Profit</p>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">$12,410.50</h2>
        </div>

        {/* 3. Low Stock Alert */}
        <div
          onClick={() => setActivePage('inventory')}
          className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 cursor-pointer transition-all hover:border-amber-300 dark:hover:border-amber-700"
        >
          <div className="flex justify-between items-start mb-2">
            <div className="p-2 bg-orange-50 text-orange-600 dark:bg-orange-950/60 dark:text-orange-400 rounded-lg">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-orange-600 dark:text-orange-400">{lowStockCount} Items</span>
          </div>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Low Stock Alert</p>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
            {lowStockCount > 0 ? 'Critically Low' : 'Stock Optimal'}
          </h2>
        </div>

        {/* 4. Business Health Score Card */}
        <div className="bg-indigo-600 p-5 rounded-2xl shadow-lg shadow-indigo-200/50 dark:shadow-none text-white relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-xs font-semibold opacity-80 uppercase tracking-wider">Business Health Score</p>
            <h2 className="text-4xl font-bold mt-1">92<span className="text-xl opacity-60">/100</span></h2>
            <p className="text-[10px] mt-2 bg-white/20 inline-block px-2 py-0.5 rounded-full font-medium">AI Status: Optimal</p>
          </div>
          <ShieldCheck className="absolute -right-4 -bottom-4 w-24 h-24 text-white/10" />
        </div>
      </div>

      {/* Main Visual Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
        {/* Chart Section (Spans 2 columns) */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6 flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="font-bold text-slate-800 dark:text-slate-100 text-lg">Revenue Growth</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Financial progress and volume trajectory</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                <button
                  onClick={() => setChartTimeframe('weekly')}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                    chartTimeframe === 'weekly'
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
                  }`}
                >
                  Weekly
                </button>
                <button
                  onClick={() => setChartTimeframe('monthly')}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                    chartTimeframe === 'monthly'
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
                  }`}
                >
                  Monthly
                </button>
              </div>

              <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                <button
                  onClick={() => setActiveTabChart('revenue')}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
                    activeTabChart === 'revenue'
                      ? 'bg-white text-indigo-600 shadow-xs dark:bg-slate-900 dark:text-indigo-400'
                      : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
                  }`}
                >
                  Revenue
                </button>
                <button
                  onClick={() => setActiveTabChart('profit')}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
                    activeTabChart === 'profit'
                      ? 'bg-white text-emerald-600 shadow-xs dark:bg-slate-900 dark:text-emerald-400'
                      : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
                  }`}
                >
                  Profit
                </button>
              </div>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              {activeTabChart === 'sales' ? (
                <BarChart data={CHART_DATA_WEEKLY}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.15} />
                  <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#1e293b',
                      borderRadius: '12px',
                      color: '#fff',
                      fontSize: '12px'
                    }}
                  />
                  <Bar dataKey="sales" fill="#6366f1" radius={[6, 6, 0, 0]} />
                </BarChart>
              ) : (
                <AreaChart data={CHART_DATA_WEEKLY}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.15} />
                  <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} tickFormatter={(val) => `$${val / 1000}k`} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#1e293b',
                      borderRadius: '12px',
                      color: '#fff',
                      fontSize: '12px'
                    }}
                    formatter={(val: any) => [`$${val.toLocaleString()}`, activeTabChart === 'revenue' ? 'Revenue' : 'Profit']}
                  />
                  <Area
                    type="monotone"
                    dataKey={activeTabChart === 'revenue' ? 'revenue' : 'profit'}
                    stroke={activeTabChart === 'revenue' ? '#6366f1' : '#10b981'}
                    strokeWidth={3}
                    fillOpacity={1}
                    fill={activeTabChart === 'revenue' ? 'url(#colorRevenue)' : 'url(#colorProfit)'}
                  />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Sidebar Cards */}
        <div className="flex flex-col gap-6">
          {/* AI Copilot Suggestion */}
          <div className="bg-gradient-to-br from-slate-900 to-indigo-900 rounded-2xl p-6 text-white shadow-md">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-200">AI Copilot Suggestion</span>
            </div>
            <p className="text-sm font-medium mb-4 leading-relaxed text-slate-100">
              "Inventory for 'Ultra-Hydrate Serum' is depleting faster than forecasted. Reorder 200 units now to avoid a potential <span className="text-orange-400 font-bold">$4.2k loss</span> in next week's sales."
            </p>
            <button
              onClick={() => setActivePage('inventory')}
              className="w-full bg-indigo-500 hover:bg-indigo-400 text-white font-bold py-3 rounded-xl text-xs transition-all border border-indigo-400/30"
            >
              Create Purchase Order
            </button>
          </div>

          {/* Top Customers Card */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 flex-1 overflow-hidden">
            <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-4 flex items-center justify-between text-sm">
              Top Customers
              <span
                onClick={() => setActivePage('customers')}
                className="text-xs text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 font-medium cursor-pointer"
              >
                View All
              </span>
            </h3>
            <div className="space-y-4">
              {customers.slice(0, 3).map((cust) => (
                <div key={cust.id} className="flex items-center gap-3">
                  <img
                    src={cust.photoUrl}
                    alt={cust.name}
                    className="w-8 h-8 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-200 truncate">{cust.name}</p>
                    <p className="text-[10px] text-slate-400 truncate">{cust.purchasesCount || 12} Orders this month</p>
                  </div>
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    ${cust.totalPurchase ? cust.totalPurchase.toLocaleString() : '4,200'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
