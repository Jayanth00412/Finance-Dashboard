import React from 'react';
import { Header } from './components/UI/Header';
import { SummaryCards } from './components/Dashboard/SummaryCards';
import { TrendsChart } from './components/Dashboard/TrendsChart';
import { CategoryBreakdown } from './components/Dashboard/CategoryBreakdown';
import { InsightsSection } from './components/Insights/InsightsSection';
import { TransactionTable } from './components/Transactions/TransactionTable';
import { useFinanceStore } from './store/financeStore';

const App: React.FC = () => {
  const { role } = useFinanceStore();

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-50 transition-colors duration-300 flex flex-col font-sans">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Hero title section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-neutral-200 dark:border-neutral-800 pb-6">
          <div>
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest bg-indigo-50 dark:bg-indigo-950/40 px-3 py-1 rounded-full border border-indigo-100 dark:border-indigo-900/50">
              Welcome back
            </span>
            <h1 className="text-3xl font-black text-neutral-900 dark:text-neutral-100 mt-2 tracking-tight">
              Finance Commander
            </h1>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
              Your comprehensive assets monitoring and expenses breakdown engine.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm bg-white dark:bg-neutral-900 px-4 py-2 rounded-xl border border-neutral-100 dark:border-neutral-800 shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-semibold text-neutral-600 dark:text-neutral-400">
              Mode: {role === 'admin' ? 'Administrator' : 'Viewer Mode (Read-Only)'}
            </span>
          </div>
        </div>

        {/* Financial Summary */}
        <SummaryCards />

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <TrendsChart />
          </div>
          <div>
            <CategoryBreakdown />
          </div>
        </div>

        {/* Insights Section */}
        <InsightsSection />

        {/* Transactions Table */}
        <TransactionTable />
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-100 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-center py-6 text-xs text-neutral-400 font-medium">
        <p>&copy;  ApexFinance Analytics Studio.</p>
      </footer>
    </div>
  );
};

export default App;
