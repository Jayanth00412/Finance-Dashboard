import { useFinanceStore } from '../store/financeStore';


export const useFinanceData = () => {
  const { transactions, searchQuery, categoryFilter, typeFilter, sortField, sortOrder } = useFinanceStore();

  // Calculate totals
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  // Filter and sort transactions for display
  const processedTransactions = transactions
    .filter((t) => {
      const matchesSearch = t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            t.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = categoryFilter === 'All' || t.category === categoryFilter;
      const matchesType = typeFilter === 'All' || t.type === typeFilter;
      return matchesSearch && matchesCategory && matchesType;
    })
    .sort((a, b) => {
      const aVal = sortField === 'date' ? new Date(a.date).getTime() : a.amount;
      const bVal = sortField === 'date' ? new Date(b.date).getTime() : b.amount;
      return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
    });

  // Calculate category breakdowns
  const categoryMap: { [key: string]: number } = {};
  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
    });

  const categoryBreakdown = Object.keys(categoryMap).map((cat) => ({
    name: cat,
    value: categoryMap[cat],
  })).sort((a, b) => b.value - a.value);

  // Highest spending category
  const highestCategory = categoryBreakdown.length > 0 ? categoryBreakdown[0] : { name: 'None', value: 0 };

  // Calculate daily balance trend
  // Let's sort transactions by date ascending first
  const sortedByDateAsc = [...transactions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
  let currentBalance = 0;
  const balanceTrend = sortedByDateAsc.map((t) => {
    currentBalance += t.type === 'income' ? t.amount : -t.amount;
    return {
      date: t.date,
      balance: currentBalance,
      income: t.type === 'income' ? t.amount : 0,
      expense: t.type === 'expense' ? t.amount : 0,
    };
  });

  // Consolidate trend by date
  const consolidatedTrend: { [key: string]: { date: string; balance: number; income: number; expense: number } } = {};
  balanceTrend.forEach((t) => {
    consolidatedTrend[t.date] = {
      date: t.date,
      balance: t.balance,
      income: (consolidatedTrend[t.date]?.income || 0) + t.income,
      expense: (consolidatedTrend[t.date]?.expense || 0) + t.expense,
    };
  });

  const trendData = Object.values(consolidatedTrend).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  // Monthly comparisons
  const monthlyData: { [key: string]: { income: number; expense: number } } = {};
  transactions.forEach((t) => {
    const month = t.date.substring(0, 7); // YYYY-MM
    if (!monthlyData[month]) {
      monthlyData[month] = { income: 0, expense: 0 };
    }
    if (t.type === 'income') {
      monthlyData[month].income += t.amount;
    } else {
      monthlyData[month].expense += t.amount;
    }
  });

  const monthlyComparison = Object.keys(monthlyData).map((month) => ({
    month,
    income: monthlyData[month].income,
    expense: monthlyData[month].expense,
  })).sort((a, b) => a.month.localeCompare(b.month));

  return {
    totalIncome,
    totalExpense,
    balance,
    processedTransactions,
    categoryBreakdown,
    highestCategory,
    trendData,
    monthlyComparison,
  };
};