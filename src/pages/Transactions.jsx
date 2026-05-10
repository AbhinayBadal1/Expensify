// src/pages/Transactions.jsx
import { useState, useMemo, useRef, useEffect } from 'react';
import { Search, Filter, ArrowDownUp, Plus, Download, Store, Plane, Banknote, Coffee, CreditCard, Landmark, ChevronLeft, ChevronRight, ChevronDown, Trash2, X, Tag, FileText, DollarSign, CheckCircle, Clock } from 'lucide-react';
import { formatCurrency, CATEGORIES, getCategoryMeta } from '../utils/formatters';

const SORT_OPTIONS = [
  { value: 'date-desc', label: 'Date (Newest)' },
  { value: 'date-asc', label: 'Date (Oldest)' },
  { value: 'amount-desc', label: 'Amount (High–Low)' },
  { value: 'amount-asc', label: 'Amount (Low–High)' },
  { value: 'name-asc', label: 'Name (A–Z)' },
  { value: 'name-desc', label: 'Name (Z–A)' },
];

const PAGE_SIZE = 8;

function AddModal({ onClose, onAdd }) {
  const [form, setForm] = useState({ name: '', amount: '', category: 'Food', currency: 'USD' });
  const [errors, setErrors] = useState({});

  const handle = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Required';
    if (!form.amount || parseFloat(form.amount) <= 0) errs.amount = 'Enter a valid amount';
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onAdd({ id: Date.now().toString(), name: form.name.trim(), amount: parseFloat(parseFloat(form.amount).toFixed(2)), category: form.category, currency: form.currency, date: new Date().toISOString() });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 slide-up">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-h4 font-bold text-text-primary">New Transaction</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-surface-muted flex items-center justify-center hover:bg-border transition-colors"><X size={16} /></button>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="label">Name</label>
            <div className="relative">
              <FileText size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral pointer-events-none" />
              <input name="name" value={form.name} onChange={handle} placeholder="e.g. Starbucks coffee" className={`input pl-10 ${errors.name ? 'border-red-400' : ''}`} />
            </div>
            {errors.name && <p className="text-caption text-red-500 mt-1">{errors.name}</p>}
          </div>
          <div className="grid grid-cols-5 gap-3">
            <div className="col-span-3">
              <label className="label">Amount</label>
              <div className="relative">
                <DollarSign size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral pointer-events-none" />
                <input name="amount" type="number" value={form.amount} onChange={handle} placeholder="0.00" step="0.01" min="0" className={`input pl-10 ${errors.amount ? 'border-red-400' : ''}`} />
              </div>
              {errors.amount && <p className="text-caption text-red-500 mt-1">{errors.amount}</p>}
            </div>
            <div className="col-span-2">
              <label className="label">Currency</label>
              <select name="currency" value={form.currency} onChange={handle} className="select">
                {['USD','EUR','GBP','INR'].map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="label">Category</label>
            <div className="relative">
              <Tag size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral pointer-events-none" />
              <select name="category" value={form.category} onChange={handle} className="select pl-10">
                {CATEGORIES.map(c => <option key={c} value={c}>{getCategoryMeta(c).label}</option>)}
              </select>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">Cancel</button>
            <button type="submit" className="btn-primary flex-1"><Plus size={16} />Add</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function FilterPanel({ activeCategory, onSelect, onClose }) {
  const ref = useRef();
  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) onClose(); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [onClose]);

  return (
    <div ref={ref} className="absolute left-0 top-12 w-56 bg-white rounded-2xl shadow-2xl border border-border z-50 overflow-hidden slide-up">
      <div className="px-4 py-3 border-b border-border">
        <p className="text-body-sm font-semibold text-text-primary">Filter by Category</p>
      </div>
      <div className="py-2">
        {['All', ...CATEGORIES].map(cat => (
          <button key={cat} onClick={() => { onSelect(cat); onClose(); }}
            className={`w-full text-left flex items-center gap-3 px-4 py-2.5 text-body-sm hover:bg-surface-muted transition-colors ${activeCategory === cat ? 'font-semibold text-primary bg-primary-50' : 'text-text-primary'}`}>
            {cat !== 'All' && <span>{getCategoryMeta(cat).icon}</span>}
            {cat === 'All' ? '🗂 All Categories' : getCategoryMeta(cat).label}
          </button>
        ))}
      </div>
    </div>
  );
}

function SortPanel({ activeSort, onSelect, onClose }) {
  const ref = useRef();
  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) onClose(); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [onClose]);

  return (
    <div ref={ref} className="absolute left-0 top-12 w-52 bg-white rounded-2xl shadow-2xl border border-border z-50 overflow-hidden slide-up">
      <div className="px-4 py-3 border-b border-border">
        <p className="text-body-sm font-semibold text-text-primary">Sort by</p>
      </div>
      <div className="py-2">
        {SORT_OPTIONS.map(opt => (
          <button key={opt.value} onClick={() => { onSelect(opt.value); onClose(); }}
            className={`w-full text-left px-4 py-2.5 text-body-sm hover:bg-surface-muted transition-colors ${activeSort === opt.value ? 'font-semibold text-primary bg-primary-50' : 'text-text-primary'}`}>
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Transactions({ expenses, onAdd, onDelete }) {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeSort, setActiveSort] = useState('date-desc');
  const [page, setPage] = useState(1);
  const [showAdd, setShowAdd] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [showSort, setShowSort] = useState(false);

  const filtered = useMemo(() => {
    let list = [...expenses];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(e => e.name.toLowerCase().includes(q) || e.category.toLowerCase().includes(q));
    }
    if (activeCategory !== 'All') list = list.filter(e => e.category === activeCategory);
    const [field, dir] = activeSort.split('-');
    list.sort((a, b) => {
      let cmp = 0;
      if (field === 'date') cmp = new Date(a.date) - new Date(b.date);
      else if (field === 'amount') cmp = a.amount - b.amount;
      else if (field === 'name') cmp = a.name.localeCompare(b.name);
      return dir === 'desc' ? -cmp : cmp;
    });
    return list;
  }, [expenses, search, activeCategory, activeSort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleDownload = () => {
    const headers = ['Name', 'Category', 'Amount', 'Currency', 'Date'];
    const rows = filtered.map(e => [e.name, e.category, e.amount.toFixed(2), e.currency || 'USD', new Date(e.date).toLocaleDateString()]);
    const csv = [headers, ...rows].map(r => r.map(v => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'transactions.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  const getIcon = (cat) => {
    const c = cat.toLowerCase();
    if (c.includes('food')) return <Coffee size={20} />;
    if (c.includes('travel')) return <Plane size={20} />;
    if (c.includes('income')) return <Banknote size={20} />;
    if (c.includes('utilities')) return <Landmark size={20} />;
    if (c.includes('marketing')) return <CreditCard size={20} />;
    return <Store size={20} />;
  };

  const getPayment = (id) => {
    const c = id.toString().charCodeAt(0) % 3;
    if (c === 0) return 'Checking •••• 8890';
    if (c === 1) return 'Amex •••• 1005';
    return 'Visa •••• 4242';
  };

  const getStatus = (id) => {
    return id.toString().charCodeAt(id.length - 1) % 4 === 0
      ? { label: 'Pending', color: 'bg-orange-400' }
      : { label: 'Completed', color: 'bg-[#4A7200]' };
  };

  const activeSortLabel = SORT_OPTIONS.find(o => o.value === activeSort)?.label || 'Date';

  return (
    <div className="flex flex-col min-h-screen pb-20 lg:pb-0">
      {showAdd && <AddModal onClose={() => setShowAdd(false)} onAdd={onAdd} />}

      <div className="lg:hidden px-4 py-6">
        <h1 className="text-[28px] leading-tight font-bold text-[#1C1F17]">Transactions</h1>
      </div>

      <div className="flex-1 p-4 lg:p-8 max-w-[1440px] w-full mx-auto">

        {/* Desktop Header Content (Page Title & Search) */}
        <div className="hidden lg:flex items-center justify-between gap-4 mb-8">
          <h1 className="text-[32px] font-bold text-[#1C1F17]">Transactions</h1>
          <div className="relative w-[300px]">
            <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral" />
            <input type="text" value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search transactions..." className="w-full pl-10 pr-4 py-2.5 bg-white border border-border rounded-xl text-body-sm outline-none focus:border-primary transition-colors" />
          </div>
        </div>

        {/* Mobile Search */}
        <div className="lg:hidden mb-4 relative">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral" />
          <input type="text" value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search transactions..." className="w-full pl-10 pr-4 py-2.5 bg-white border border-border rounded-xl text-body-sm outline-none focus:border-primary transition-colors" />
        </div>

        {/* Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            {/* Filter */}
            <div className="relative">
              <button onClick={() => { setShowFilter(p => !p); setShowSort(false); }}
                className={`flex items-center gap-2 bg-white border px-4 py-2.5 rounded-xl text-body-sm font-semibold hover:bg-surface-muted transition-colors ${activeCategory !== 'All' ? 'border-primary text-primary' : 'border-border text-[#1C1F17]'}`}>
                <Filter size={18} />
                {activeCategory === 'All' ? 'Filter' : activeCategory}
                {activeCategory !== 'All' && <button onClick={(e) => { e.stopPropagation(); setActiveCategory('All'); }} className="ml-1"><X size={14} /></button>}
              </button>
              {showFilter && <FilterPanel activeCategory={activeCategory} onSelect={(c) => { setActiveCategory(c); setPage(1); }} onClose={() => setShowFilter(false)} />}
            </div>
            {/* Sort */}
            <div className="relative">
              <button onClick={() => { setShowSort(p => !p); setShowFilter(false); }}
                className="flex items-center gap-2 bg-white border border-border px-4 py-2.5 rounded-xl text-body-sm font-semibold text-[#1C1F17] hover:bg-surface-muted transition-colors">
                <ArrowDownUp size={18} />
                {activeSortLabel}
                <ChevronDown size={16} className="ml-1 text-neutral" />
              </button>
              {showSort && <SortPanel activeSort={activeSort} onSelect={setActiveSort} onClose={() => setShowSort(false)} />}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setShowAdd(true)}
              className="flex items-center gap-2 bg-[#4A7200] text-white px-5 py-2.5 rounded-xl text-body-sm font-semibold hover:bg-[#3A5800] transition-colors shadow-sm">
              <Plus size={18} />New Transaction
            </button>
            <button onClick={handleDownload}
              className="hidden sm:flex w-11 h-11 bg-white border border-border rounded-xl items-center justify-center text-[#1C1F17] hover:bg-surface-muted transition-colors shrink-0" title="Download CSV">
              <Download size={20} />
            </button>
          </div>
        </div>

        {/* Active filters summary */}
        {(activeCategory !== 'All' || search) && (
          <div className="flex items-center gap-2 mb-4 flex-wrap">
            <span className="text-caption text-neutral">Showing {filtered.length} result{filtered.length !== 1 ? 's' : ''}</span>
            {search && <span className="inline-flex items-center gap-1 bg-primary-50 text-primary text-caption font-medium px-2.5 py-1 rounded-full">"{search}" <button onClick={() => setSearch('')}><X size={12} /></button></span>}
            {activeCategory !== 'All' && <span className="inline-flex items-center gap-1 bg-primary-50 text-primary text-caption font-medium px-2.5 py-1 rounded-full">{activeCategory} <button onClick={() => setActiveCategory('All')}><X size={12} /></button></span>}
          </div>
        )}

        {/* Table */}
        <div className="card overflow-hidden bg-white border border-border rounded-2xl">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead>
                <tr className="bg-[#F2F5EC] border-b border-border">
                  <th className="text-left text-body-sm font-semibold text-[#515449] px-6 py-4 w-[30%]">Merchant</th>
                  <th className="text-left text-body-sm font-semibold text-[#515449] px-6 py-4 w-[15%]">Category</th>
                  <th className="text-left text-body-sm font-semibold text-[#515449] px-6 py-4 w-[10%]">Date</th>
                  <th className="text-left text-body-sm font-semibold text-[#515449] px-6 py-4 w-[20%]">Payment</th>
                  <th className="text-left text-body-sm font-semibold text-[#515449] px-6 py-4 w-[15%]">Amount</th>
                  <th className="text-left text-body-sm font-semibold text-[#515449] px-6 py-4 w-[10%]">Status</th>
                  <th className="w-[5%]"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {paginated.map(e => {
                  const d = new Date(e.date);
                  const isIncome = e.category.toLowerCase().includes('income');
                  const status = getStatus(e.id);
                  return (
                    <tr key={e.id} className="hover:bg-[#F9F9F9] transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-[#F2F5EC] flex items-center justify-center text-[#515449] shrink-0">{getIcon(e.category)}</div>
                          <div>
                            <p className="text-[15px] font-bold text-[#1C1F17]">{e.name}</p>
                            <p className="text-[13px] text-[#75786C]">Online</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4"><span className="inline-flex px-3 py-1 bg-[#E1E3D9] text-[#515449] text-[13px] font-semibold rounded-full">{e.category}</span></td>
                      <td className="px-6 py-4"><div className="text-[13px] text-[#515449] leading-tight">{d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}<br />{d.getFullYear()}</div></td>
                      <td className="px-6 py-4"><div className="flex items-center gap-2 text-[13px] text-[#515449]"><CreditCard size={16} /><span>{getPayment(e.id)}</span></div></td>
                      <td className="px-6 py-4"><span className={`text-[16px] font-bold ${isIncome ? 'text-[#4A7200]' : 'text-[#1C1F17]'}`}>{isIncome ? '+' : '-'}{formatCurrency(e.amount)}</span></td>
                      <td className="px-6 py-4">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F2F5EC] text-[#515449] text-[13px] font-semibold rounded-full">
                          <div className={`w-2 h-2 rounded-full ${status.color}`} />{status.label}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button onClick={() => onDelete(e.id)} className="opacity-0 group-hover:opacity-100 text-[#75786C] hover:text-red-500 transition-all p-2 rounded-lg hover:bg-red-50" title="Delete">
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {paginated.length === 0 && (
                  <tr><td colSpan={7} className="px-6 py-16 text-center text-neutral">No transactions found.</td></tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {filtered.length > 0 && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-4 border-t border-border bg-white">
              <p className="text-[13px] font-medium text-[#75786C]">
                Showing {Math.min((page - 1) * PAGE_SIZE + 1, filtered.length)}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} results
              </p>
              <div className="flex items-center gap-2">
                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                  className="w-8 h-8 flex items-center justify-center rounded-lg border border-border text-[#75786C] hover:bg-surface-muted transition-colors disabled:opacity-40">
                  <ChevronLeft size={16} />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                  <button key={p} onClick={() => setPage(p)}
                    className={`w-8 h-8 flex items-center justify-center rounded-lg font-medium text-[13px] transition-colors ${page === p ? 'bg-[#4A7200] text-white' : 'text-[#1C1F17] hover:bg-[#F2F5EC]'}`}>
                    {p}
                  </button>
                ))}
                <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                  className="w-8 h-8 flex items-center justify-center rounded-lg border border-border text-[#75786C] hover:bg-surface-muted transition-colors disabled:opacity-40">
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
