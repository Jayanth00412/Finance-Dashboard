import React from 'react';
import { Sun, Moon, Shield, Eye, RefreshCw } from 'lucide-react';
import { useFinanceStore } from '../../store/financeStore';

export const Header: React.FC = () => {
  const { role, setRole, darkMode, setDarkMode, resetTransactions } = useFinanceStore();

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // Ensure dark mode class is initialized correctly
  React.useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-md border-b border-neutral-100 dark:border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-md shadow-indigo-600/30">
            A
          </div>
          <div>
            <span className="text-lg font-black tracking-tight text-neutral-900 dark:text-neutral-100">
              Apex<span className="text-indigo-600 font-bold">Finance</span>
            </span>
            <span className="block text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest leading-none">
              Analytics Studio
            </span>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          
          {/* Role selector dropdown */}
          <div className="flex items-center gap-2 bg-neutral-100 dark:bg-neutral-800 px-3 py-1.5 rounded-xl border border-neutral-200 dark:border-neutral-700 text-sm">
            {role === 'admin' ? (
              <Shield className="h-4 w-4 text-indigo-600" />
            ) : (
              <Eye className="h-4 w-4 text-neutral-400" />
            )}
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as 'admin' | 'viewer')}
              className="bg-transparent focus:outline-none text-neutral-700 dark:text-neutral-300 font-semibold"
            >
              <option value="viewer">Viewer (Read-only)</option>
              <option value="admin">Admin (Full access)</option>
            </select>
          </div>

          {/* Dark Mode toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-xl transition-colors border border-transparent hover:border-neutral-100 dark:hover:border-neutral-800"
            title="Toggle Theme"
          >
            {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          {/* Reset Demo Data */}
          <button
            onClick={resetTransactions}
            className="p-2 text-neutral-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-xl transition-colors border border-transparent hover:border-neutral-100 dark:hover:border-neutral-800"
            title="Reload Mock Data"
          >
            <RefreshCw className="h-4 w-4" />
          </button>

        </div>
      </div>
    </header>
  );
};