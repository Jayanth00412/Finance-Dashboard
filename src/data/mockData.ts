export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: string;
  type: 'income' | 'expense';
  description: string;
}

export const CATEGORIES = [
  'Salary',
  'Investment',
  'Freelance',
  'Food & Dining',
  'Rent & Bills',
  'Travel',
  'Shopping',
  'Entertainment',
  'Health',
  'Other'
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: '1', date: '2026-02-15', amount: 4500, category: 'Salary', type: 'income', description: 'Monthly Corporate Salary' },
  { id: '2', date: '2026-02-14', amount: 1500, category: 'Investment', type: 'income', description: 'Dividends Payout' },
  { id: '3', date: '2026-02-14', amount: 120, category: 'Food & Dining', type: 'expense', description: 'Steakhouse Dinner' },
  { id: '4', date: '2026-02-13', amount: 1200, category: 'Rent & Bills', type: 'expense', description: 'Apartment Rent' },
  { id: '5', date: '2026-02-12', amount: 85, category: 'Travel', type: 'expense', description: 'Uber Rides' },
  { id: '6', date: '2026-02-11', amount: 300, category: 'Shopping', type: 'expense', description: 'Nike Running Shoes' },
  { id: '7', date: '2026-02-10', amount: 650, category: 'Freelance', type: 'income', description: 'Website Design Project' },
  { id: '8', date: '2026-02-09', amount: 45, category: 'Entertainment', type: 'expense', description: 'Movie Night & Popcorn' },
  { id: '9', date: '2026-02-08', amount: 110, category: 'Health', type: 'expense', description: 'Pharmacy & Supplements' },
  { id: '10', date: '2026-02-07', amount: 200, category: 'Other', type: 'expense', description: 'Pet Supplies' },
  { id: '11', date: '2026-02-06', amount: 80, category: 'Food & Dining', type: 'expense', description: 'Grocery Shopping' },
  { id: '12', date: '2026-02-05', amount: 250, category: 'Travel', type: 'expense', description: 'Train Ticket' },
  { id: '13', date: '2026-02-04', amount: 150, category: 'Rent & Bills', type: 'expense', description: 'Electricity Bill' },
  { id: '14', date: '2026-02-03', amount: 95, category: 'Shopping', type: 'expense', description: 'Amazon Books' },
  { id: '15', date: '2026-02-02', amount: 1200, category: 'Investment', type: 'income', description: 'Crypto Profit' },
  { id: '16', date: '2026-02-01', amount: 35, category: 'Food & Dining', type: 'expense', description: 'Coffee & Donuts' },
  { id: '17', date: '2026-01-31', amount: 180, category: 'Health', type: 'expense', description: 'Doctor Appointment' },
  { id: '18', date: '2026-01-30', amount: 4500, category: 'Salary', type: 'income', description: 'Monthly Salary' },
  { id: '19', date: '2026-01-29', amount: 400, category: 'Freelance', type: 'income', description: 'Logo Design' },
  { id: '20', date: '2026-01-28', amount: 130, category: 'Entertainment', type: 'expense', description: 'Concert Ticket' },
  { id: '21', date: '2026-01-27', amount: 75, category: 'Food & Dining', type: 'expense', description: 'Lunch Meeting' },
  { id: '22', date: '2026-01-26', amount: 50, category: 'Travel', type: 'expense', description: 'Gas Station' }
];
