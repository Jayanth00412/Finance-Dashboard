import React from 'react';
import { Sparkles, TrendingUp, TrendingDown, Target, Lightbulb, AlertTriangle } from 'lucide-react';
import { useFinanceData } from '../../hooks/useFinanceData';

export const InsightsSection: React.FC = () => {
  const { highestCategory, totalIncome, totalExpense, monthlyComparison } = useFinanceData();

  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome) * 100 : 0;

  // Let's generate dynamic recommendations
  const getInsights = () => {
    const insightsList = [];

    // Highest category spending alert
    if (highestCategory.value > 0) {
      insightsList.push({
        title: 'Top Spending Category',
        text: `Your largest expense is "${highestCategory.name}" which totals $${highestCategory.value.toLocaleString()}. Try finding subscriptions or habits you can trim.`,
        icon: Target,
        color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/30 border-amber-100 dark:border-amber-900/50',
      });
    }

    // Savings rate insight
    if (savingsRate > 20) {
      insightsList.push({
        title: 'Healthy Savings Rate',
        text: `Excellent job! You are saving ${savingsRate.toFixed(0)}% of your income. You are above the recommended 20% savings rule.`,
        icon: Sparkles,
        color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/30 border-indigo-100 dark:border-indigo-900/50',
      });
    } else if (savingsRate > 0) {
      insightsList.push({
        title: 'Savings Opportunity',
        text: `You are saving ${savingsRate.toFixed(0)}% of your income. Aim to save at least 20% by cutting back on non-essential spending.`,
        icon: Lightbulb,
        color: 'text-sky-600 bg-sky-50 dark:bg-sky-950/30 border-sky-100 dark:border-sky-900/50',
      });
    } else {
      insightsList.push({
        title: 'Expense Warning',
        text: 'Your expenses exceed or match your income. We recommend auditing your recent purchases to stay out of debt.',
        icon: AlertTriangle,
        color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/30 border-rose-100 dark:border-rose-900/50',
      });
    }

    return insightsList;
  };

  const insights = getInsights();

  const formatCurrency = (value: number) => {
    return `$${value.toLocaleString()}`;
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-100 dark:border-neutral-800 shadow-sm">
        <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-100 mb-1 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-indigo-600" />
          <span>Financial Smart Insights</span>
        </h3>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-6">
          AI-generated calculations and suggestions based on your data.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {insights.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className={`p-5 rounded-xl border flex gap-4 ${item.color}`}>
                <div className="p-2.5 rounded-lg bg-white dark:bg-neutral-900 h-fit shadow-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-neutral-900 dark:text-neutral-100 mb-1">{item.title}</h4>
                  <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-100 dark:border-neutral-800 shadow-sm">
        <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 mb-1">Monthly Comparison</h3>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-4">Tracking your cash flow month by month</p>

        <div className="space-y-4">
          {monthlyComparison.length === 0 ? (
            <p className="text-sm text-neutral-400">Insufficient monthly data</p>
          ) : (
            monthlyComparison.map((m) => {
              const diff = m.income - m.expense;
              const isPositive = diff >= 0;

              return (
                <div key={m.month} className="border-b border-neutral-100 dark:border-neutral-800 pb-4 last:pb-0 last:border-0">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-neutral-800 dark:text-neutral-200">{m.month}</span>
                    <span className={`text-sm font-bold flex items-center gap-1 ${isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                      {formatCurrency(Math.abs(diff))} {isPositive ? 'Net Gain' : 'Net Loss'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-neutral-400 block mb-1">Income</span>
                      <span className="font-medium text-emerald-600 text-sm">{formatCurrency(m.income)}</span>
                    </div>
                    <div>
                      <span className="text-neutral-400 block mb-1">Expense</span>
                      <span className="font-medium text-rose-600 text-sm">{formatCurrency(m.expense)}</span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};