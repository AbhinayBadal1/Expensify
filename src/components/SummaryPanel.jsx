import { useMemo } from 'react';
import { formatCurrency, getCategoryMeta, getCategoryTotals } from '../utils/formatters';
import { PieChart } from 'lucide-react';

export default function SummaryPanel({ expenses }) {
  const stats = useMemo(() => {
    const total = expenses.reduce((sum, e) => sum + e.amount, 0);
    const categoryTotals = getCategoryTotals(expenses);
    const sortedCats = Object.entries(categoryTotals).sort(([, a], [, b]) => b - a);
    return { total, sortedCats };
  }, [expenses]);

  return (
    <div className="flex flex-col gap-4">
      {/* Category Breakdown */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <PieChart size={17} className="text-primary" />
          <h3 className="text-body font-semibold text-text-primary">By Category</h3>
        </div>

        {stats.sortedCats.length === 0 ? (
          <div className="text-center py-6">
            <p className="text-body-sm text-neutral">No data yet</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {stats.sortedCats.map(([cat, amount]) => {
              const meta = getCategoryMeta(cat);
              const pct = stats.total > 0 ? (amount / stats.total) * 100 : 0;
              const isTop = cat === stats.sortedCats[0][0];

              return (
                <div key={cat} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{meta.icon}</span>
                      <span className="text-body-sm font-medium text-text-primary">{cat}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-body-sm font-semibold text-text-primary">
                        {formatCurrency(amount)}
                      </span>
                      <span className={`text-caption px-1.5 py-0.5 rounded-md font-medium ${isTop ? 'bg-primary-50 text-primary' : 'bg-surface-muted text-neutral'
                        }`}>
                        {pct.toFixed(0)}%
                      </span>
                    </div>
                  </div>
                  <div className="progress-bar">
                    <div
                      className={isTop ? 'progress-fill-green' : 'progress-fill-purple'}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
