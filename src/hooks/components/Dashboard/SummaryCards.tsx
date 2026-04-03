import React from 'react';
import { DollarSign, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { useFinanceData } from '../../hooks/useFinanceData';

export const SummaryCards: React.FC = () => {
  const { totalIncome, totalExpense, balance } = useFinanceData();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  };

  const cards = [
    {
      title: 'Total Balance',
      amount: balance,
      icon: DollarSign,
      color: 'bg-indigo-600',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-950/30',
      borderColor: 'border-indigo-100 dark:border-indigo-900/50',
      description: 'Combined assets minus expenses',
      change: '+4.5% from last month',
      changeType: 'up',
    },
    {
      title: 'Total Income',
      amount: totalIncome,
      icon: TrendingUp,
      color: 'bg-emerald-600',
      textColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50 dark:bg-emerald-950/30',
      borderColor: 'border-emerald-100 dark:border-emerald-900/50',
      description: 'All revenue streams included',
      change: '+12.3% from last month',
      changeType: 'up',
    },
    {
      title: 'Total Expenses',
      amount: totalExpense,
      icon: TrendingDown,
      color: 'bg-rose-600',
      textColor: 'text-rose-600',
      bgColor: 'bg-rose-50 dark:bg-rose-950/30',
      borderColor: 'border-rose-100 dark:border-rose-900/50',
      description: 'Money spent across categories',
      change: '-2.1% from last month',
      changeType: 'down',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <div
            key={index}
            className={`p-6 rounded-2xl border ${card.borderColor} bg-white dark:bg-neutral-900 shadow-sm transition-all duration-300 hover:shadow-md relative overflow-hidden group`}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                  {card.title}
                </p>
                <h3 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 mt-1">
                  {formatCurrency(card.amount)}
                </h3>
              </div>
              <div className={`p-3 rounded-xl ${card.bgColor} ${card.textColor} transition-transform duration-300 group-hover:scale-110`}>
                <Icon className="h-6 w-6" />
              </div>
            </div>

            <div className="flex items-center text-sm mt-2">
              <span
                className={`flex items-center gap-1 font-medium ${
                  card.changeType === 'up' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {card.changeType === 'up' ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                {card.change}
              </span>
              <span className="text-neutral-400 dark:text-neutral-500 ml-2 text-xs">
                {card.description}
              </span>
            </div>

            <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-transparent via-neutral-200 dark:via-neutral-800 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        );
      })}
    </div>
  );
};