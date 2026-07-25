import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { PageView } from '../../../types';
import {
  LayoutDashboard,
  Users,
  CreditCard,
  Package,
  ShoppingBag,
  Sparkles,
  BarChart3,
  Settings,
  LogOut,
  X,
  Building2,
  ShieldCheck
} from 'lucide-react';

interface SidebarProps {
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isMobileOpen, onCloseMobile }) => {
  const { activePage, setActivePage, logout } = useAuth();
  const { inventory, ledger, settings } = useApp();

  // Badges
  const lowStockCount = inventory.filter(i => i.stock <= i.minStockLevel).length;
  const overdueCount = ledger.filter(l => l.pendingAmount > 0 && new Date(l.dueDate) < new Date()).length;

  const navItems: { id: PageView; label: string; icon: React.FC<{ className?: string }>; badge?: number; badgeColor?: string }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'customers', label: 'Customer Mgmt', icon: Users },
    { id: 'ledger', label: 'Credit Ledger', icon: CreditCard, badge: overdueCount, badgeColor: 'bg-rose-500 text-white' },
    { id: 'inventory', label: 'Inventory', icon: Package, badge: lowStockCount, badgeColor: 'bg-amber-500 text-white' },
    { id: 'sales', label: 'Sales & Billing', icon: ShoppingBag },
    { id: 'copilot', label: 'AI Copilot', icon: Sparkles, badgeColor: 'bg-indigo-600 text-white' },
    { id: 'reports', label: 'Reports & Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleNavClick = (page: PageView) => {
    setActivePage(page);
    onCloseMobile();
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isMobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300 dark:border-slate-800 dark:bg-slate-900 lg:static lg:translate-x-0 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNavClick('dashboard')}>
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-sm">
              N
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-800 dark:text-slate-100">
              Nexora AI
            </span>
          </div>

          <button
            onClick={onCloseMobile}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Business Selector Card */}
        <div className="px-4 pt-4 pb-2">
          <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300 font-bold text-xs">
              <Building2 className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold text-slate-800 dark:text-slate-100">{settings.businessName}</p>
              <p className="truncate text-[10px] text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                AI Active & Synced
              </p>
            </div>
          </div>
        </div>

        {/* Navigation List */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;

            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`flex w-full items-center justify-between px-4 py-3 text-xs font-medium rounded-xl transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700 font-semibold dark:bg-indigo-950/80 dark:text-indigo-300'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`h-5 w-5 ${
                      isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>

                {/* Badge or PRO tag */}
                {item.id === 'copilot' ? (
                  <span className="ml-auto text-[10px] bg-indigo-100 text-indigo-600 px-1.5 py-0.5 rounded font-bold dark:bg-indigo-900/60 dark:text-indigo-300">
                    PRO
                  </span>
                ) : item.badge !== undefined && item.badge > 0 ? (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${item.badgeColor || 'bg-indigo-100 text-indigo-700'}`}
                  >
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        {/* Subscription / Upgrade Card */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800">
          <div className="bg-indigo-600 p-4 rounded-xl text-white shadow-sm">
            <p className="text-xs opacity-80 mb-1">AI Subscription</p>
            <p className="text-sm font-semibold mb-3">Business Elite Plan</p>
            <button
              onClick={() => handleNavClick('settings')}
              className="w-full bg-white/10 hover:bg-white/20 py-2 rounded-lg text-xs font-medium transition-colors text-white"
            >
              Upgrade Center
            </button>
          </div>
        </div>

        {/* Footer Logout */}
        <div className="border-t border-slate-100 p-3 dark:border-slate-800">
          <button
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/30"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};
