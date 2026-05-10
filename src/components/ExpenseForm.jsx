// src/components/ExpenseForm.jsx
import { useState } from 'react';
import { Plus, DollarSign, Tag, FileText } from 'lucide-react';
import { CATEGORIES, getCategoryMeta } from '../utils/formatters';

const CURRENCIES = ['USD', 'EUR', 'GBP', 'INR'];

export default function ExpenseForm({ onAdd }) {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [currency, setCurrency] = useState('USD');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Expense name is required';
    else if (name.trim().length < 2) newErrors.name = 'Name must be at least 2 characters';
    if (!amount) newErrors.amount = 'Amount is required';
    else if (isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) newErrors.amount = 'Enter a valid positive amount';
    else if (parseFloat(amount) > 1000000) newErrors.amount = 'Amount seems too large';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    onAdd({
      id: Date.now().toString(),
      name: name.trim(),
      amount: parseFloat(parseFloat(amount).toFixed(2)),
      category,
      currency,
      date: new Date().toISOString(),
    });

    // Reset form
    setName('');
    setAmount('');
    setCategory('Food');
    setCurrency('USD');

    setTimeout(() => setIsSubmitting(false), 300);
  };

  const meta = getCategoryMeta(category);

  return (
    <form onSubmit={handleSubmit} className="card p-6 slide-up">
      <h3 className="text-h4 font-semibold text-text-primary mb-5">Add Expense</h3>

      <div className="space-y-4">
        {/* Expense Name */}
        <div>
          <label className="label" htmlFor="expense-name">
            Expense Name
          </label>
          <div className="relative">
            <FileText size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral pointer-events-none" />
            <input
              id="expense-name"
              type="text"
              value={name}
              onChange={e => { setName(e.target.value); setErrors(p => ({...p, name: ''})); }}
              placeholder="e.g. Starbucks coffee"
              className={`input pl-10 ${errors.name ? 'border-red-400 focus:border-red-400 focus:ring-red-100' : ''}`}
              maxLength={60}
            />
          </div>
          {errors.name && (
            <p className="text-caption text-red-500 mt-1">{errors.name}</p>
          )}
        </div>

        {/* Amount + Currency row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label" htmlFor="expense-amount">Amount</label>
            <div className="relative">
              <DollarSign size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral pointer-events-none" />
              <input
                id="expense-amount"
                type="number"
                value={amount}
                onChange={e => { setAmount(e.target.value); setErrors(p => ({...p, amount: ''})); }}
                placeholder="0.00"
                step="0.01"
                min="0"
                className={`input pl-10 ${errors.amount ? 'border-red-400 focus:border-red-400 focus:ring-red-100' : ''}`}
              />
            </div>
            {errors.amount && (
              <p className="text-caption text-red-500 mt-1">{errors.amount}</p>
            )}
          </div>

          <div>
            <label className="label" htmlFor="expense-currency">Currency</label>
            <select
              id="expense-currency"
              value={currency}
              onChange={e => setCurrency(e.target.value)}
              className="select"
            >
              {CURRENCIES.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="label" htmlFor="expense-category">Category</label>
          <div className="relative">
            <Tag size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral pointer-events-none" />
            <select
              id="expense-category"
              value={category}
              onChange={e => setCategory(e.target.value)}
              className="select pl-10"
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{getCategoryMeta(cat).label}</option>
              ))}
            </select>
          </div>

          {/* Category preview */}
          <div className={`inline-flex items-center gap-2 mt-2 px-3 py-1.5 rounded-lg ${meta.bg} ${meta.border} border`}>
            <span className="text-sm">{meta.icon}</span>
            <span className={`text-caption font-medium ${meta.color}`}>{meta.label}</span>
          </div>
        </div>

        {/* Submit */}
        <button
          id="add-expense-btn"
          type="submit"
          disabled={isSubmitting}
          className="btn-primary w-full mt-2"
        >
          <Plus size={18} strokeWidth={2.5} />
          {isSubmitting ? 'Adding...' : 'Add Expense'}
        </button>
      </div>
    </form>
  );
}
