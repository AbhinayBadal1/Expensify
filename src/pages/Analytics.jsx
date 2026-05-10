// src/pages/Analytics.jsx
import { useMemo } from 'react';
import { formatCurrency, formatCurrencyCompact, getCategoryMeta } from '../utils/formatters';
import {
  ArrowUpRight, ArrowDown, ArrowUp, Wallet, Landmark, PiggyBank,
  ChevronDown, MoreHorizontal, Home, Utensils, Car, ShoppingBag, Box
} from 'lucide-react';

export default function Analytics({ expenses = [] }) {
  const stats = useMemo(() => {
    let totalIncome = 0;
    let totalSpend = 0;
    const catTotals = {};
    const monthlySpend = [0, 0, 0, 0, 0, 0]; // Last 6 months
    const dayTotals = [0, 0, 0, 0, 0, 0, 0]; // Sun to Sat
    
    const now = new Date();

    expenses.forEach(e => {
      const d = new Date(e.date);
      const isIncome = e.category === 'Income';
      
      if (isIncome) {
        totalIncome += e.amount;
      } else {
        totalSpend += e.amount;
        catTotals[e.category] = (catTotals[e.category] || 0) + e.amount;
      }

      // Monthly
      const monthDiff = (now.getFullYear() - d.getFullYear()) * 12 + (now.getMonth() - d.getMonth());
      if (monthDiff >= 0 && monthDiff < 6 && !isIncome) {
        monthlySpend[5 - monthDiff] += e.amount;
      }

      // This week
      const dayDiff = Math.floor((now - d) / (1000 * 60 * 60 * 24));
      if (dayDiff < 7 && dayDiff >= 0 && !isIncome) {
        dayTotals[d.getDay()] += e.amount;
      }
    });

    const netSavings = totalIncome - totalSpend;
    const sortedCats = Object.entries(catTotals).sort((a, b) => b[1] - a[1]);
    const topCats = sortedCats.slice(0, 4);

    return { totalIncome, totalSpend, netSavings, sortedCats, topCats, monthlySpend, dayTotals };
  }, [expenses]);

  const maxMonth = Math.max(...stats.monthlySpend, 1);
  const maxDay = Math.max(...stats.dayTotals, 1);
  
  const circumference = 471;
  let currentRotation = 0;
  const pieSegments = stats.topCats.map(([cat, amt]) => {
    const percent = stats.totalSpend > 0 ? amt / stats.totalSpend : 0;
    const dash = percent * circumference;
    const rest = circumference - dash;
    const rotation = currentRotation * 360;
    currentRotation += percent;
    return { cat, percent, dash, rest, rotation, amt, meta: getCategoryMeta(cat) };
  });

  const getDayName = (i) => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][i];

  return (
    <div className="flex flex-col min-h-screen pb-20 lg:pb-0">
      <div className="lg:hidden px-4 py-6">
        <h1 className="text-[28px] leading-tight font-bold text-[#1C1F17]">Analytics</h1>
        <p className="text-[15px] text-[#515449] mt-1">Your financial health at a glance.</p>
      </div>

      <div className="flex-1 p-4 lg:p-8 max-w-[1440px] w-full mx-auto">
        <div className="mb-6 lg:mb-8 hidden lg:block">
          <h1 className="text-h1 font-bold text-text-primary">Analytics Overview</h1>
        </div>

        {/* --- MOBILE VIEW --- */}
        <div className="grid lg:hidden grid-cols-1 gap-5">
          <div className="card p-5 shadow-sm rounded-3xl bg-white border border-[#F2F5EC]">
            <h2 className="text-[18px] font-bold text-[#1C1F17] mb-1">This Month</h2>
            <p className="text-[11px] font-semibold text-[#75786C] tracking-wider mb-2">NET SAVINGS</p>
            <div className="flex items-center gap-3 mb-6">
              <div className={`text-[32px] font-bold ${stats.netSavings >= 0 ? 'text-[#3A5800]' : 'text-text-primary'}`}>
                {stats.netSavings >= 0 ? '+' : '-'}{formatCurrency(Math.abs(stats.netSavings))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#F2F5EC] rounded-2xl p-4">
                <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#515449] mb-1">
                  <ArrowDown size={16} className="text-[#4A7200]" />
                  Income
                </div>
                <div className="text-[20px] font-bold text-[#1C1F17]">{formatCurrency(stats.totalIncome)}</div>
              </div>
              <div className="bg-[#F2F5EC] rounded-2xl p-4">
                <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#515449] mb-1">
                  <ArrowUp size={16} className="text-[#C056B0]" />
                  Expense
                </div>
                <div className="text-[20px] font-bold text-[#1C1F17]">{formatCurrency(stats.totalSpend)}</div>
              </div>
            </div>
          </div>

          <div className="card p-5 shadow-sm rounded-3xl bg-white border border-[#F2F5EC]">
            <h3 className="text-[18px] font-bold text-[#1C1F17] mb-6">Category Split</h3>
            <div className="flex flex-col items-center">
              <div className="relative w-[180px] h-[180px] mb-8">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
                  <circle cx="100" cy="100" fill="none" r="75" stroke="#E1E3D9" strokeWidth="40"></circle>
                  {pieSegments.map((seg, i) => (
                    <circle key={i} cx="100" cy="100" fill="none" r="75" stroke={seg.meta.barColor}
                      strokeDasharray={`${seg.dash} ${seg.rest}`} strokeDashoffset="0"
                      transform={`rotate(${seg.rotation} 100 100)`} strokeWidth="40" />
                  ))}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[12px] font-medium text-[#515449]">Total</span>
                  <span className="text-[20px] font-bold text-[#1C1F17]">{formatCurrency(stats.totalSpend)}</span>
                </div>
              </div>
              
              <div className="w-full space-y-5">
                {pieSegments.map(seg => (
                  <div key={seg.cat} className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: seg.meta.barColor }}></div>
                      <span className="text-[14px] text-[#1C1F17]">{seg.meta.label}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-[14px] font-semibold text-[#1C1F17]">{formatCurrency(seg.amt)}</p>
                      <p className="text-[12px] text-[#75786C]">{(seg.percent * 100).toFixed(0)}%</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* --- DESKTOP VIEW --- */}
        <div className="hidden lg:grid grid-cols-12 gap-6">
          <div className="col-span-12 grid grid-cols-3 gap-6">
            <div className="card p-6 bg-white border border-border shadow-sm rounded-none lg:rounded-2xl">
              <div className="flex justify-between items-center mb-4">
                <span className="text-body-sm font-semibold text-neutral">Total Spend</span>
                <div className="text-primary rounded-full bg-[#F2F5EC] w-8 h-8 flex items-center justify-center">
                  <Wallet size={18} />
                </div>
              </div>
              <div className="text-h1 font-bold text-text-primary">{formatCurrency(stats.totalSpend)}</div>
            </div>
            <div className="card p-6 bg-white border border-border shadow-sm rounded-none lg:rounded-2xl">
              <div className="flex justify-between items-center mb-4">
                <span className="text-body-sm font-semibold text-neutral">Total Income</span>
                <div className="text-primary rounded-full bg-[#F2F5EC] w-8 h-8 flex items-center justify-center">
                  <Landmark size={18} />
                </div>
              </div>
              <div className="text-h1 font-bold text-text-primary">{formatCurrency(stats.totalIncome)}</div>
            </div>
            <div className="card p-6 bg-white border border-border shadow-sm rounded-none lg:rounded-2xl">
              <div className="flex justify-between items-center mb-4">
                <span className="text-body-sm font-semibold text-neutral">Net Savings</span>
                <div className="text-primary rounded-full bg-[#F2F5EC] w-8 h-8 flex items-center justify-center">
                  <PiggyBank size={18} />
                </div>
              </div>
              <div className={`text-h1 font-bold ${stats.netSavings >= 0 ? 'text-[#4A7200]' : 'text-text-primary'}`}>
                {stats.netSavings >= 0 ? '+' : '-'}{formatCurrency(Math.abs(stats.netSavings))}
              </div>
            </div>
          </div>

          <div className="col-span-8 card p-6 flex flex-col min-h-[350px] bg-white border border-border shadow-sm rounded-none lg:rounded-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-body font-semibold text-text-primary">Monthly Spending Trend</h3>
            </div>
            <div className="flex-1 w-full flex items-end justify-between px-4 pb-4">
              {stats.monthlySpend.map((amt, i) => {
                const height = maxMonth > 0 ? (amt / maxMonth) * 200 : 0;
                return (
                  <div key={i} className="flex flex-col items-center gap-3 w-1/8">
                    <div className="text-caption text-neutral">{formatCurrencyCompact(amt)}</div>
                    <div className="w-[40px] bg-[#4A7200] rounded-t-sm transition-all duration-500" style={{ height: `${Math.max(height, 4)}px` }}></div>
                    <span className="text-body-sm font-medium text-neutral">M{i+1}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="col-span-4 card p-6 flex flex-col bg-white border border-border shadow-sm rounded-none lg:rounded-2xl">
            <h3 className="text-body font-semibold text-text-primary mb-6">Category Breakdown</h3>
            <div className="flex-1 flex flex-col items-center justify-center pt-4">
              <svg className="w-48 h-48 mb-8 transform -rotate-90" viewBox="0 0 200 200">
                <circle cx="100" cy="100" fill="none" r="75" stroke="#E1E3D9" strokeWidth="40"></circle>
                {pieSegments.map((seg, i) => (
                  <circle key={i} cx="100" cy="100" fill="none" r="75" stroke={seg.meta.barColor}
                    strokeDasharray={`${seg.dash} ${seg.rest}`} strokeDashoffset="0"
                    transform={`rotate(${seg.rotation} 100 100)`} strokeWidth="40" />
                ))}
              </svg>
              <div className="w-full space-y-3">
                {pieSegments.map(seg => (
                  <div key={seg.cat} className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: seg.meta.barColor }}></div>
                      <span className="text-body-sm font-medium text-text-primary">{seg.meta.label}</span>
                    </div>
                    <span className="text-body-sm font-semibold">{(seg.percent * 100).toFixed(0)}%</span>
                  </div>
                ))}
                {pieSegments.length === 0 && <p className="text-center text-neutral text-body-sm">No expenses yet.</p>}
              </div>
            </div>
          </div>

          <div className="col-span-12 card p-6 bg-white border border-border shadow-sm rounded-none lg:rounded-2xl">
            <h3 className="text-body font-semibold text-text-primary mb-6">Top Spending Categories</h3>
            <div className="flex flex-col">
              {pieSegments.map(seg => (
                <div key={seg.cat} className="flex justify-between items-center py-4 border-b border-border first:pt-0 last:border-0">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full ${seg.meta.bg} flex items-center justify-center ${seg.meta.color} text-[24px]`}>
                      {seg.meta.icon}
                    </div>
                    <div>
                      <p className="text-body-sm font-semibold text-text-primary">{seg.meta.label}</p>
                      <p className="text-caption text-neutral mt-0.5">{seg.cat}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-body-sm font-semibold text-text-primary">{formatCurrency(seg.amt)}</p>
                    <p className="text-caption text-neutral mt-0.5">{(seg.percent * 100).toFixed(0)}% of total</p>
                  </div>
                </div>
              ))}
              {pieSegments.length === 0 && <p className="text-center text-neutral py-4">No data to display.</p>}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}


