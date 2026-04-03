import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Transaction, MOCK_TRANSACTIONS } from '../data/mockData';

interface FinanceState {
  transactions: Transaction[];
  role: 'admin' | 'viewer';
  darkMode: boolean;
  searchQuery: string;
  categoryFilter: string;
  typeFilter: string;
  sortField: 'date' | 'amount';
  sortOrder: 'asc' | 'desc';
  
  // Actions
  setRole: (role: 'admin' | 'viewer') => void;
  setDarkMode: (darkMode: boolean) => void;
  setSearchQuery: (query: string) => void;
  setCategoryFilter: (category: string) => void;
  setTypeFilter: (type: string) => void;
  setSortField: (field: 'date' | 'amount') => void;
  setSortOrder: (order: 'asc' | 'desc') => void;
  
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  editTransaction: (id: string, transaction: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  resetTransactions: () => void;
}

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set) => ({
      transactions: MOCK_TRANSACTIONS,
      role: 'admin',
      darkMode: false,
      searchQuery: '',
      categoryFilter: 'All',
      typeFilter: 'All',
      sortField: 'date',
      sortOrder: 'desc',

      setRole: (role) => set({ role }),
      setDarkMode: (darkMode) => set({ darkMode }),
      setSearchQuery: (searchQuery) => set({ searchQuery }),
      setCategoryFilter: (categoryFilter) => set({ categoryFilter }),
      setTypeFilter: (typeFilter) => set({ typeFilter }),
      setSortField: (sortField) => set({ sortField }),
      setSortOrder: (sortOrder) => set({ sortOrder }),

      addTransaction: (tx) => set((state) => ({
        transactions: [
          { ...tx, id: crypto.randomUUID() },
          ...state.transactions
        ]
      })),

      editTransaction: (id, updatedTx) => set((state) => ({
        transactions: state.transactions.map((tx) =>
          tx.id === id ? { ...tx, ...updatedTx } : tx
        )
      })),

      deleteTransaction: (id) => set((state) => ({
        transactions: state.transactions.filter((tx) => tx.id !== id)
      })),

      resetTransactions: () => set({ transactions: MOCK_TRANSACTIONS })
    }),
    {
      name: 'finance-storage',
      partialize: (state) => ({
        transactions: state.transactions,
        role: state.role,
        darkMode: state.darkMode
      })
    }
  )
);
