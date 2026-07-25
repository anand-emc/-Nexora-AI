import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import {
  Search,
  Moon,
  Sun,
  Bell,
  PlusCircle,
  ChevronDown,
  User,
  LogOut,
  Settings as SettingsIcon,
  Sparkles,
  Menu,
  CheckCircle2,
  AlertTriangle,
  Info,
  X
} from 'lucide-react';

interface NavbarProps {
  onToggleSidebarMobile: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleSidebarMobile }) => {
  const { user, logout, darkMode, toggleDarkMode, setActivePage } = useAuth();
  const {
    settings,
    notifications,
    unreadNotificationCount,
    markNotificationAsRead,
    clearNotifications,
    setIsQuickBillingOpen,
    globalSearchQuery,
    setGlobalSearchQuery
  } = useApp();

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-30 flex h-16 sm:h-20 w-full items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-8 transition-colors dark:border-slate-800 dark:bg-slate-900">
      {/* Left section: Mobile menu, Greeting & Search */}
      <div className="flex items-center gap-3 md:gap-6">
        <button
          onClick={onToggleSidebarMobile}
          id="btn-toggle-mobile-sidebar"
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
          title="Open Navigation"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Header Greeting Title on larger screens */}
        <div className="hidden sm:block">
          <h1 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100 leading-tight">
            Good morning, {user?.name ? user.name.split(' ')[0] : 'Sarah'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Here's your business health report for {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </p>
        </div>
      </div>

      {/* Center/Right Search & Actions */}
      <div className="flex items-center gap-4 sm:gap-6">
        {/* Global Search */}
        <div className="relative">
          <input
            type="text"
            value={globalSearchQuery}
            onChange={(e) => setGlobalSearchQuery(e.target.value)}
            placeholder="Search anything..."
            id="input-global-search"
            className="w-44 sm:w-64 bg-slate-100 dark:bg-slate-800 border-none rounded-full px-4 py-2 text-xs sm:text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
          />
          {globalSearchQuery && (
            <button
              onClick={() => setGlobalSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Invoice Action */}
          <button
            onClick={() => setIsQuickBillingOpen(true)}
            id="btn-quick-billing-nav"
            className="hidden sm:flex items-center gap-1.5 rounded-full bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-indigo-500 active:scale-95"
          >
            <PlusCircle className="h-4 w-4" />
            <span>New Invoice</span>
          </button>

          {/* AI Copilot Quick Jump */}
          <button
            onClick={() => setActivePage('copilot')}
            id="btn-copilot-nav"
            className="flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50/80 px-3 py-1.5 text-xs font-semibold text-indigo-700 transition-all hover:bg-indigo-100 dark:border-indigo-800/60 dark:bg-indigo-950/50 dark:text-indigo-300"
            title="Open Nexora AI Copilot"
          >
            <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            <span className="hidden md:inline">AI Copilot</span>
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            id="btn-dark-mode-toggle"
            className="rounded-full p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5 text-slate-500" />}
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsNotifOpen(!isNotifOpen)}
              id="btn-notifications-toggle"
              className="relative p-2 text-slate-400 hover:text-indigo-600 transition-colors rounded-full"
              title="Notifications"
            >
              <Bell className="h-6 w-6" />
              {unreadNotificationCount > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900" />
              )}
            </button>

            {isNotifOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900 z-50 overflow-hidden">
                <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-slate-900 dark:text-slate-100 text-sm">Notifications</h4>
                    {unreadNotificationCount > 0 && (
                      <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                        {unreadNotificationCount} new
                      </span>
                    )}
                  </div>
                  {notifications.length > 0 && (
                    <button
                      onClick={clearNotifications}
                      className="text-xs text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60">
                  {notifications.length === 0 ? (
                    <div className="p-6 text-center text-xs text-slate-500 dark:text-slate-400">
                      No new notifications
                    </div>
                  ) : (
                    notifications.map((n) => (
                      <div
                        key={n.id}
                        onClick={() => markNotificationAsRead(n.id)}
                        className={`flex items-start gap-3 p-3.5 text-xs transition-colors cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 ${
                          !n.read ? 'bg-indigo-50/40 dark:bg-indigo-950/20' : ''
                        }`}
                      >
                        <div className="mt-0.5">
                          {n.type === 'warning' && <AlertTriangle className="h-4 w-4 text-amber-500" />}
                          {n.type === 'success' && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                          {n.type === 'info' && <Info className="h-4 w-4 text-indigo-500" />}
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-slate-900 dark:text-slate-100">{n.title}</p>
                          <p className="mt-0.5 text-slate-600 dark:text-slate-300 leading-snug">{n.message}</p>
                          <span className="mt-1 block text-[10px] text-slate-400">{n.time}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Profile Avatar */}
          <div className="relative">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              id="btn-user-profile-menu"
              className="flex items-center gap-2 rounded-full transition-opacity hover:opacity-90"
            >
              <div className="w-10 h-10 rounded-full border border-slate-200 bg-indigo-600 text-white flex items-center justify-center font-bold text-xs dark:border-slate-700">
                {user?.name ? user.name.slice(0, 2).toUpperCase() : 'SJ'}
              </div>
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200 bg-white py-2 shadow-xl dark:border-slate-800 dark:bg-slate-900 z-50">
                <div className="border-b border-slate-100 px-4 py-2.5 dark:border-slate-800">
                  <p className="text-xs font-bold text-slate-900 dark:text-slate-100">{user?.name || 'Sarah Jenkins'}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{user?.email || 'sarah@nexora.ai'}</p>
                  <span className="mt-1.5 inline-block rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    Role: {user?.role || 'Owner'}
                  </span>
                </div>

                <button
                  onClick={() => {
                    setActivePage('settings');
                    setIsProfileOpen(false);
                  }}
                  className="flex w-full items-center gap-2 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <User className="h-4 w-4 text-slate-400" />
                  Profile & Business Info
                </button>

                <button
                  onClick={() => {
                    setActivePage('settings');
                    setIsProfileOpen(false);
                  }}
                  className="flex w-full items-center gap-2 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <SettingsIcon className="h-4 w-4 text-slate-400" />
                  Settings
                </button>

                <div className="my-1 border-t border-slate-100 dark:border-slate-800" />

                <button
                  onClick={() => {
                    setIsProfileOpen(false);
                    logout();
                  }}
                  id="btn-logout"
                  className="flex w-full items-center gap-2 px-4 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/30"
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
