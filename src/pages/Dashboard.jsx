// src/pages/Dashboard.jsx
import { useMemo } from 'react';
import { getTodayFormatted, formatCurrency, getCategoryTotals } from '../utils/formatters';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';
import SummaryPanel from '../components/SummaryPanel';
import CurrencyConverter from '../components/CurrencyConverter';
import StatsCard from '../components/StatsCard';
import { Wallet, TrendingUp, PieChart, Hash } from 'lucide-react';

export default function Dashboard({ expenses, onAdd, onDelete }) {
  const stats = useMemo(() => {
    const total = expenses.reduce((s, e) => s + e.amount, 0);
    const catTotals = getCategoryTotals(expenses);
    const topCat = Object.entries(catTotals).sort(([,a],[,b]) => b - a)[0];
    const now = new Date();
    const thisMonth = expenses.filter(e => {
      const d = new Date(e.date);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    });
    const monthTotal = thisMonth.reduce((s, e) => s + e.amount, 0);
    return { total, topCat, monthTotal, count: expenses.length };
  }, [expenses]);

  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex-1 p-4 lg:p-8 max-w-[1600px] w-full mx-auto">
        {/* Page Header */}
        <div className="mb-6 lg:mb-8">
          <p className="text-caption text-neutral mb-0.5">{getTodayFormatted()}</p>
          <h1 className="text-h1 font-bold text-text-primary">Dashboard</h1>
          <p className="text-body text-neutral mt-1">Track, manage, and analyse your expenses</p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6 lg:mb-8">
          <StatsCard
            title="Total Expenses"
            value={formatCurrency(stats.total)}
            subtitle={`${stats.count} entries`}
            icon={<Wallet size={20} />}
            iconBg="bg-primary-50"
            iconColor="text-primary"
          />
          <StatsCard
            title="This Month"
            value={formatCurrency(stats.monthTotal)}
            subtitle={new Date().toLocaleDateString('en-US', { month: 'long' })}
            icon={<TrendingUp size={20} />}
            iconBg="bg-accent/10"
            iconColor="text-accent"
            accent
          />
          <StatsCard
            title="Top Category"
            value={stats.topCat ? stats.topCat[0] : '—'}
            subtitle={stats.topCat ? formatCurrency(stats.topCat[1]) : 'No data'}
            icon={<PieChart size={20} />}
            iconBg="bg-surface-muted"
            iconColor="text-neutral-dark"
          />
          <StatsCard
            title="Entries"
            value={stats.count.toString()}
            subtitle="all time"
            icon={<Hash size={20} />}
            iconBg="bg-primary-100"
            iconColor="text-primary-700"
          />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
          {/* Left column */}
          <div className="lg:col-span-4 xl:col-span-3 flex flex-col gap-4">
            <ExpenseForm onAdd={onAdd} />
            <CurrencyConverter totalAmount={stats.total} baseCurrency={expenses[0]?.currency || 'USD'} />
          </div>

          {/* Middle column */}
          <div className="lg:col-span-5 xl:col-span-6">
            <ExpenseList expenses={expenses} onDelete={onDelete} />
          </div>

          {/* Right column */}
          <div className="lg:col-span-3 xl:col-span-3">
            <SummaryPanel expenses={expenses} />
          </div>
        </div>
      </div>
    </div>
  );
}
