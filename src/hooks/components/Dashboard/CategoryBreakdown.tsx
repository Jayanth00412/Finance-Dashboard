import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useFinanceData } from '../../hooks/useFinanceData';

const COLORS = ['#6366f1', '#10b981', '#f43f5e', '#f59e0b', '#0ea5e9', '#d946ef', '#8b5cf6', '#64748b'];

export const CategoryBreakdown: React.FC = () => {
  const { categoryBreakdown } = useFinanceData();

  const totalExpense = categoryBreakdown.reduce((sum, item) => sum + item.value, 0);

  const formatCurrency = (value: number) => {
    return `$${value.toLocaleString()}`;
  };

  return (
    <div className="bg-white dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-100 dark:border-neutral-800 shadow-sm">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">Spending Breakdown</h3>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">Expense distribution by category</p>
      </div>

      <div className="h-64 w-full relative">
        {categoryBreakdown.length === 0 ? (
          <div className="h-full flex items-center justify-center text-neutral-400">
            <p className="text-sm">No expenses recorded yet</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e5e5e5',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                }}
                formatter={(value: any) => [`$${Number(value).toLocaleString()}`, 'Spent']}
              />
              <Pie
                data={categoryBreakdown}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={85}
                paddingAngle={4}
                dataKey="value"
              >
                {categoryBreakdown.map((_entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="mt-4 space-y-2 max-h-40 overflow-y-auto custom-scrollbar pr-2">
        {categoryBreakdown.map((item, index) => {
          const percentage = totalExpense > 0 ? (item.value / totalExpense) * 100 : 0;
          const color = COLORS[index % COLORS.length];

          return (
            <div key={item.name} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }}></span>
                <span className="text-neutral-700 dark:text-neutral-300 font-medium">{item.name}</span>
              </div>
              <div className="flex items-center gap-4 text-neutral-500 dark:text-neutral-400">
                <span>{formatCurrency(item.value)}</span>
                <span className="text-xs bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 rounded-full font-semibold">
                  {percentage.toFixed(0)}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};