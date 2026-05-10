// src/components/ExpenseCard.jsx
import { Trash2, Calendar } from 'lucide-react';
import { formatCurrency, formatDate, getCategoryMeta } from '../utils/formatters';

export default function ExpenseCard({ expense, onDelete }) {
  const { id, name, amount, category, currency = 'USD', date } = expense;
  const meta = getCategoryMeta(category);

  return (
    <div
      id={`expense-${id}`}
      className="flex items-center gap-4 p-4 rounded-2xl border border-border bg-surface hover:border-primary/20 hover:shadow-card-hover transition-all duration-200 group animate-in"
    >
      {/* Category icon */}
      <div className={`w-11 h-11 ${meta.bg} rounded-xl flex items-center justify-center shrink-0 text-lg`}>
        {meta.icon}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-body-sm font-semibold text-text-primary truncate">{name}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className={`badge ${meta.bg} ${meta.color} ${meta.border} border`}>
            {meta.label}
          </span>
          <span className="flex items-center gap-1 text-caption text-neutral">
            <Calendar size={11} />
            {formatDate(date, 'relative')}
          </span>
        </div>
      </div>

      {/* Amount */}
      <div className="text-right shrink-0">
        <p className="text-body font-bold text-text-primary">
          {formatCurrency(amount, currency)}
        </p>
        {currency !== 'USD' && (
          <p className="text-caption text-neutral">{currency}</p>
        )}
      </div>

      {/* Delete */}
      <button
        id={`delete-expense-${id}`}
        onClick={() => onDelete(id)}
        className="btn-danger opacity-0 group-hover:opacity-100 shrink-0 transition-opacity duration-200"
        aria-label={`Delete ${name}`}
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}
