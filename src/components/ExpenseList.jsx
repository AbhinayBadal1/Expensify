// src/components/ExpenseList.jsx
import { Receipt, Search } from 'lucide-react';
import { useState } from 'react';
import ExpenseCard from './ExpenseCard';

export default function ExpenseList({ expenses, onDelete }) {
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');

  const categories = ['All', ...new Set(expenses.map(e => e.category))];

  const filtered = expenses
    .filter(e => {
      const matchSearch = e.name.toLowerCase().includes(search.toLowerCase());
      const matchCat = filterCategory === 'All' || e.category === filterCategory;
      return matchSearch && matchCat;
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="card overflow-hidden">
      {/* Header */}
      <div className="px-5 pt-5 pb-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-h4 font-semibold text-text-primary">Recent Expenses</h3>
          <span className="badge bg-primary-50 text-primary border border-primary/10">
            {expenses.length} total
          </span>
        </div>

        {/* Search + filter */}
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral" />
            <input
              id="search-expenses"
              type="search"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search expenses..."
              className="input pl-10 py-2.5 text-body-sm"
            />
          </div>
          <select
            id="filter-category"
            value={filterCategory}
            onChange={e => setFilterCategory(e.target.value)}
            className="select py-2.5 text-body-sm w-32 flex-shrink-0"
          >
            {categories.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* List */}
      <div className="p-4 flex flex-col gap-2 max-h-[480px] overflow-y-auto scrollbar-thin">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-14 text-center">
            <div className="w-14 h-14 bg-surface-muted rounded-2xl flex items-center justify-center mb-4">
              <Receipt size={24} className="text-neutral" />
            </div>
            <p className="text-body font-medium text-text-secondary">
              {expenses.length === 0 ? 'No expenses yet' : 'No matches found'}
            </p>
            <p className="text-body-sm text-neutral mt-1">
              {expenses.length === 0
                ? 'Add your first expense using the form'
                : 'Try adjusting your search or filter'}
            </p>
          </div>
        ) : (
          filtered.map(expense => (
            <ExpenseCard
              key={expense.id}
              expense={expense}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
}
