import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import { AuthPages } from './components/auth/AuthPages';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { DashboardView } from './components/dashboard/DashboardView';
import { CustomerManagementView } from './components/customers/CustomerManagementView';
import { CreditLedgerView } from './components/ledger/CreditLedgerView';
import { InventoryView } from './components/inventory/InventoryView';
import { SalesView } from './components/sales/SalesView';
import { AICopilotView } from './components/copilot/AICopilotView';
import { ReportsView } from './components/reports/ReportsView';
import { SettingsView } from './components/settings/SettingsView';
import { QuickBillingModal } from './components/sales/QuickBillingModal';

const AppContent: React.FC = () => {
  const { isAuthenticated, activePage } = useAuth();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  if (!isAuthenticated) {
    return <AuthPages />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 font-sans antialiased selection:bg-indigo-500 selection:text-white transition-colors duration-200">
      {/* Top Navigation Header */}
      <Navbar onToggleSidebarMobile={() => setIsMobileOpen(!isMobileOpen)} />

      {/* Main Layout Container */}
      <div className="flex pt-16 sm:pt-20 min-h-screen">
        {/* Responsive Sidebar */}
        <Sidebar isMobileOpen={isMobileOpen} onCloseMobile={() => setIsMobileOpen(false)} />

        {/* Dynamic Main Workspace View */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-7xl mx-auto w-full min-w-0 transition-all duration-300">
          {activePage === 'dashboard' && <DashboardView />}
          {activePage === 'customers' && <CustomerManagementView />}
          {activePage === 'ledger' && <CreditLedgerView />}
          {activePage === 'inventory' && <InventoryView />}
          {activePage === 'sales' && <SalesView />}
          {activePage === 'copilot' && <AICopilotView />}
          {activePage === 'reports' && <ReportsView />}
          {activePage === 'settings' && <SettingsView />}
        </main>
      </div>

      {/* Global Quick Invoice Billing Modal */}
      <QuickBillingModal />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </AuthProvider>
  );
}
