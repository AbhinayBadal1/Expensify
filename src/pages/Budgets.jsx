// src/pages/Budgets.jsx
import { useMemo, useState, useEffect } from 'react';
import { Wallet, Calendar, PiggyBank, Home, Utensils, Car, ShoppingBag, AlertTriangle, Plus, TrendingUp, CheckCircle2, Trash2, X } from 'lucide-react';
import { formatCurrency, getCategoryTotals } from '../utils/formatters';

const STORAGE_FIXED_KEY = 'expensify_fixed_expenses';

const DEFAULT_FIXED = [
  { id: 'f1', name: 'Housing', amount: 1500, icon: 'Home' },
  { id: 'f2', name: 'Transportation', amount: 300, icon: 'Car' },
];

const ICON_MAP = {
  Home: Home,
  Car: Car,
  Utensils: Utensils,
  ShoppingBag: ShoppingBag,
  Wallet: Wallet,
};

export default function Budgets({ expenses, rates, currencyCode = 'USD' }) {
  const [fixedExpenses, setFixedExpenses] = useState(() => {
    const saved = localStorage.getItem(STORAGE_FIXED_KEY);
    return saved ? JSON.parse(saved) : DEFAULT_FIXED;
  });
  const [showAddModal, setShowAddModal] = useState(false);
  const [newFixed, setNewFixed] = useState({ name: '', amount: '', icon: 'Wallet' });

  useEffect(() => {
    localStorage.setItem(STORAGE_FIXED_KEY, JSON.stringify(fixedExpenses));
  }, [fixedExpenses]);

  // Helper to convert USD to target currency
  const convert = (amount) => {
    if (currencyCode === 'USD' || !rates || !rates[currencyCode]) return amount;
    return amount * rates[currencyCode];
  };

  const stats = useMemo(() => {
    const variableSpent = expenses.reduce((s, e) => s + e.amount, 0);
    // Fixed expenses are stored in USD, so we convert them for display/calculation
    const fixedSpentUSD = fixedExpenses.reduce((s, e) => s + Number(e.amount), 0);
    const fixedSpent = convert(fixedSpentUSD);
    const totalSpent = variableSpent + fixedSpent;
    const catTotals = getCategoryTotals(expenses);
    
    return { variableSpent, fixedSpent, totalSpent, catTotals, fixedSpentUSD };
  }, [expenses, fixedExpenses, rates, currencyCode]);

  const totalBudgetUSD = 5000;
  const targetSavingsUSD = 1200;
  const savedUSD = 850;

  const totalBudget = convert(totalBudgetUSD);
  const targetSavings = convert(targetSavingsUSD);
  const saved = convert(savedUSD);
  
  const remaining = Math.max(0, totalBudget - stats.totalSpent);
  const pctUsed = Math.min(100, (stats.totalSpent / totalBudget) * 100);

  // Variable categories based on real expense data (already converted in App.jsx)
  const variableCategories = [
    { name: 'Food & Dining', icon: Utensils, bg: 'bg-surface-muted', text: 'text-neutral-dark', spent: stats.catTotals['Food'] || 0, limit: convert(600) },
    { name: 'Shopping', icon: ShoppingBag, bg: 'bg-tertiary/10', text: 'text-tertiary', spent: stats.catTotals['Other'] || 0, limit: convert(400) },
  ];

  const handleAddFixed = (e) => {
    e.preventDefault();
    if (!newFixed.name || !newFixed.amount) return;
    
    // When adding, if we are NOT in USD, we should convert the input back to USD for storage
    let amountUSD = Number(newFixed.amount);
    if (currencyCode !== 'USD' && rates && rates[currencyCode]) {
      amountUSD = amountUSD / rates[currencyCode];
    }

    const item = {
      ...newFixed,
      id: Date.now().toString(),
      amount: amountUSD
    };
    setFixedExpenses([...fixedExpenses, item]);
    setNewFixed({ name: '', amount: '', icon: 'Wallet' });
    setShowAddModal(false);
  };

  const removeFixed = (id) => {
    setFixedExpenses(fixedExpenses.filter(f => f.id !== id));
  };

  return (
    <div className="flex flex-col min-h-screen relative">
      {/* Add Fixed Expense Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowAddModal(false)} />
          <div className="bg-surface rounded-2xl p-6 w-full max-w-md relative z-10 shadow-2xl border border-border">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-h4 font-bold text-text-primary">Add Fixed Expense</h3>
              <button onClick={() => setShowAddModal(false)} className="text-neutral hover:text-text-primary">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleAddFixed} className="space-y-4">
              <div>
                <label className="block text-caption font-bold text-neutral uppercase mb-1.5">Expense Name</label>
                <input
                  autoFocus
                  type="text"
                  placeholder="e.g. Netflix Subscription"
                  className="input"
                  value={newFixed.name}
                  onChange={e => setNewFixed({ ...newFixed, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block text-caption font-bold text-neutral uppercase mb-1.5">Monthly Amount ({currencyCode})</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral">
                    {currencyCode === 'INR' ? '₹' : currencyCode === 'EUR' ? '€' : currencyCode === 'GBP' ? '£' : '$'}
                  </span>
                  <input
                    type="number"
                    placeholder="0.00"
                    className="input pl-7"
                    value={newFixed.amount}
                    onChange={e => setNewFixed({ ...newFixed, amount: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-caption font-bold text-neutral uppercase mb-1.5">Icon</label>
                <div className="flex gap-3">
                  {Object.keys(ICON_MAP).map(iconName => {
                    const Icon = ICON_MAP[iconName];
                    return (
                      <button
                        key={iconName}
                        type="button"
                        onClick={() => setNewFixed({ ...newFixed, icon: iconName })}
                        className={`w-12 h-12 rounded-xl flex items-center justify-center border-2 transition-all ${
                          newFixed.icon === iconName ? 'border-primary bg-primary-50 text-primary' : 'border-border text-neutral hover:border-neutral'
                        }`}
                      >
                        <Icon size={20} />
                      </button>
                    );
                  })}
                </div>
              </div>
              <button type="submit" className="btn-primary w-full py-3 mt-4">
                Add Monthly Expense
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="flex-1 p-4 lg:p-8 max-w-[1440px] w-full mx-auto">
        {/* Header */}
        <div className="flex justify-between items-end mb-6 lg:mb-8 hidden lg:flex">
          <div>
            <h1 className="text-h1 font-bold text-text-primary">Monthly Budgets</h1>
            <p className="text-body text-neutral mt-2">Manage your spending limits and fixed costs.</p>
          </div>
          <button className="btn-primary" onClick={() => setShowAddModal(true)}>
            <Plus size={18} />
            New Fixed Expense
          </button>
        </div>

        {/* Mobile Header sub */}
        <div className="lg:hidden mb-6 flex justify-between items-center">
          <div>
            <p className="text-body-sm text-neutral">Overview</p>
          </div>
          <button className="btn-primary px-3 py-1.5 text-caption" onClick={() => setShowAddModal(true)}>
            <Plus size={16} />
            Add
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
          {/* Total Budget Widget */}
          <div className="card p-5 lg:p-6 md:col-span-2 flex flex-col justify-between overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none" />
            
            <div className="flex justify-between items-start mb-6 lg:mb-8 relative z-10">
              <div>
                <h3 className="text-body font-semibold text-text-primary">Total Monthly Budget</h3>
                <p className="text-[2.5rem] leading-[1.1] font-bold text-primary mt-2">{formatCurrency(totalBudget)}</p>
              </div>
              <div className="bg-primary-50 text-primary px-3 py-1 rounded-full text-caption font-semibold flex items-center gap-1">
                <TrendingUp size={14} />
                On Track
              </div>
            </div>

            <div className="relative z-10">
              <div className="flex justify-between text-body-sm font-medium text-neutral mb-2">
                <div className="flex gap-4">
                  <span>Fixed: {formatCurrency(stats.fixedSpent)}</span>
                  <span>Variable: {formatCurrency(stats.variableSpent)}</span>
                </div>
                <span className="font-bold text-text-primary">Remaining: {formatCurrency(remaining)}</span>
              </div>
              <div className="h-3 w-full bg-border rounded-full overflow-hidden flex">
                <div className="h-full bg-primary-600 opacity-60" style={{ width: `${(stats.fixedSpent / totalBudget) * 100}%` }} />
                <div className="h-full bg-primary" style={{ width: `${(stats.variableSpent / totalBudget) * 100}%` }} />
              </div>
              <p className="text-caption text-neutral mt-2 text-right">{pctUsed.toFixed(0)}% of total budget allocated</p>
            </div>
          </div>

          {/* Savings Target Card */}
          <div className="bg-primary text-white rounded-2xl p-5 lg:p-6 shadow-card flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 opacity-10">
              <PiggyBank size={140} className="-mt-8 -mr-8" strokeWidth={1.5} />
            </div>
            
            <div className="relative z-10">
              <h3 className="text-body font-semibold opacity-90">Savings Target</h3>
              <p className="text-h2 font-bold mt-2">{formatCurrency(targetSavings)}</p>
              <p className="text-caption opacity-80 mt-1">Goal for this month</p>
            </div>

            <div className="relative z-10 mt-8 lg:mt-12">
              <div className="flex justify-between text-caption mb-2 opacity-90">
                <span>Saved: {formatCurrency(saved)}</span>
                <span>70%</span>
              </div>
              <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-white" style={{ width: '70%' }} />
              </div>
            </div>
          </div>

          {/* Fixed Monthly Expenses */}
          <div className="card p-5 lg:p-6">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <Calendar size={20} className="text-primary" />
                <h3 className="text-body font-semibold text-text-primary">Fixed Monthly</h3>
              </div>
              <span className="text-caption font-bold text-primary">{formatCurrency(stats.fixedSpent)}</span>
            </div>
            
            <div className="flex flex-col gap-3">
              {fixedExpenses.map((fixed) => {
                const Icon = ICON_MAP[fixed.icon] || Wallet;
                return (
                  <div key={fixed.id} className="flex items-center justify-between p-3 rounded-xl bg-surface-muted group">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-primary shadow-sm">
                        <Icon size={16} />
                      </div>
                      <div>
                        <p className="text-body-sm font-semibold text-text-primary">{fixed.name}</p>
                        <div className="flex items-center gap-1 text-primary">
                          <CheckCircle2 size={12} />
                          <span className="text-[10px] font-bold uppercase tracking-wider">Paid Monthly</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-body-sm font-bold text-text-primary">{formatCurrency(convert(fixed.amount))}</span>
                      <button 
                        onClick={() => removeFixed(fixed.id)}
                        className="text-neutral opacity-0 group-hover:opacity-100 hover:text-[#D92D20] transition-all"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                );
              })}
              {fixedExpenses.length === 0 && (
                <p className="text-caption text-neutral text-center py-4">No fixed expenses added yet.</p>
              )}
            </div>
          </div>

          {/* Variable Category Allocations */}
          <div className="card p-5 lg:p-6 md:col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-body font-semibold text-text-primary">Variable Allocations</h3>
              <button className="text-primary text-body-sm font-semibold">Edit Limits</button>
            </div>
            
            <div className="flex flex-col gap-4">
              {variableCategories.map((cat, i) => {
                const Icon = cat.icon;
                const pct = Math.min(100, (cat.spent / cat.limit) * 100);
                const overspent = cat.spent > cat.limit;
                
                return (
                  <div key={i} className="group border-b border-border pb-4 last:border-0 last:pb-0">
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full ${cat.bg} flex items-center justify-center ${cat.text}`}>
                          <Icon size={18} strokeWidth={2.5} />
                        </div>
                        <div>
                          <p className="text-body-sm font-semibold text-text-primary">{cat.name}</p>
                          <p className={`text-caption mt-0.5 ${overspent ? 'text-[#D92D20]' : 'text-neutral'}`}>
                            {formatCurrency(cat.spent)} / {formatCurrency(cat.limit)}
                          </p>
                        </div>
                      </div>
                      <span className={`text-body-sm font-semibold ${overspent ? 'text-[#D92D20]' : 'text-text-primary'}`}>
                        {pct.toFixed(0)}%
                      </span>
                    </div>
                    <div className="h-2 w-full bg-border rounded-full overflow-hidden">
                      <div className={`h-full transition-all duration-700 ${overspent ? 'bg-[#D92D20]' : 'bg-primary'}`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
