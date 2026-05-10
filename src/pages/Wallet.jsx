// src/pages/Wallet.jsx
import { Plus, CreditCard, Building2, SendHorizontal, ArrowUpRight, ArrowDownRight, MoreVertical } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

export default function Wallet({ rates = {}, currencyCode = 'USD' }) {
  const convertAmount = (amount) => {
    if (Object.keys(rates).length === 0 || currencyCode === 'USD') return amount;
    return amount * (rates[currencyCode] || 1);
  };

  const totalBalance = convertAmount(24592.50);

  const linkedCards = [
    { name: 'Chase Sapphire', type: 'Credit •••• 9920', balance: convertAmount(4500.00), limitValue: 10000 },
    { name: 'Bank of America', type: 'Debit •••• 1152', balance: convertAmount(12450.00), limit: 'Available' },
  ];

  const recentTransfers = [
    { name: 'From Bank of America', date: 'Today, 10:24 AM', amount: convertAmount(2500.00), type: 'in', status: 'Completed' },
    { name: 'To Vanguard IRA', date: 'Yesterday', amount: convertAmount(500.00), type: 'out', status: 'Completed' },
    { name: 'To Chase Sapphire', date: 'Oct 24, 2023', amount: convertAmount(1245.00), type: 'out', status: 'Completed' },
    { name: 'From Stripe Inc', date: 'Oct 22, 2023', amount: convertAmount(8400.00), type: 'in', status: 'Completed' },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Mobile Header */}
      <div className="lg:hidden sticky top-0 z-30 bg-surface/95 backdrop-blur-sm border-b border-border px-4 py-3 flex justify-between items-center">
        <h1 className="text-h4 font-bold text-text-primary">Wallet</h1>
      </div>

      <div className="flex-1 p-4 lg:p-8 max-w-[1440px] w-full mx-auto">
        {/* Header */}
        <div className="flex justify-between items-end mb-6 lg:mb-8 hidden lg:flex">
          <div>
            <h1 className="text-h1 font-bold text-text-primary">Wallet</h1>
            <p className="text-body text-neutral mt-2">Manage your cards and balances.</p>
          </div>
          <button className="btn-primary">
            <Plus size={18} />
            Add Card
          </button>
        </div>

        <div className="lg:hidden mb-6 flex justify-between items-center">
          <p className="text-body-sm text-neutral">Current Balance</p>
          <button className="btn-primary px-3 py-1.5 text-caption">
            <Plus size={16} /> Add Card
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col gap-4 lg:gap-6">
            
            {/* Balance & Main Card */}
            <div className="card p-5 lg:p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="text-body-sm font-semibold text-text-primary mb-1">Total Balance</p>
                  <h2 className="text-[2.5rem] leading-[1.1] font-bold text-text-primary">{formatCurrency(totalBalance)}</h2>
                  <p className="text-caption text-neutral mt-2">Available across 2 accounts</p>
                </div>
                <div className="bg-primary-50 text-primary px-3 py-1 rounded-full text-caption font-semibold flex items-center gap-1">
                  <ArrowUpRight size={14} />
                  +2.4%
                </div>
              </div>

              {/* Bank Card Graphic */}
              <div className="relative w-full aspect-[1.586/1] bg-primary rounded-2xl p-6 text-white shadow-card-lg overflow-hidden flex flex-col justify-between">
                {/* Decorative background circles */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-20 -mt-20 pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mb-10 mr-10 pointer-events-none" />
                
                <div className="relative z-10 flex justify-between items-start">
                  <div>
                    <p className="font-semibold tracking-wider text-white/90">Expensify Bank</p>
                    <p className="text-caption text-white/70">Debit</p>
                  </div>
                  <div className="w-12 h-8 rounded bg-white/20 flex items-center justify-center">
                    <CreditCard size={20} className="text-white" />
                  </div>
                </div>

                <div className="relative z-10 mt-auto">
                  <p className="text-h3 font-mono tracking-widest mb-4">•••• •••• •••• 4289</p>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-white/70 mb-1">Cardholder</p>
                      <p className="font-medium text-body-sm tracking-wide">ALEX MERCER</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-white/70 mb-1">Valid Thru</p>
                      <p className="font-medium text-body-sm tracking-wide">12/26</p>
                    </div>
                    <div className="text-white font-bold italic tracking-tighter">VISA</div>
                  </div>
                </div>
              </div>
              
              {/* Card Actions (Mobile mainly) */}
              <div className="flex gap-3 mt-6 lg:hidden">
                <button className="flex-1 btn-primary bg-[#5B8C00] text-white py-3">
                  <SendHorizontal size={18} /> Transfers
                </button>
                <button className="flex-1 btn-secondary py-3 border-border">
                  <CreditCard size={18} /> Add Card
                </button>
              </div>
            </div>

            {/* Linked Cards */}
            <div className="card p-5 lg:p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-body font-semibold text-text-primary">Linked Cards</h3>
                <button className="text-primary text-body-sm font-semibold">Manage</button>
              </div>
              
              <div className="flex flex-col gap-4">
                {linkedCards.map((card, i) => (
                  <div key={i} className="flex items-center justify-between border-b border-border pb-4 last:border-0 last:pb-0">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-surface-muted border border-border flex items-center justify-center">
                        <Building2 size={20} className="text-neutral-dark" />
                      </div>
                      <div>
                        <p className="text-body-sm font-semibold text-text-primary">{card.name}</p>
                        <p className="text-caption text-neutral mt-0.5">{card.type}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-body-sm font-semibold text-text-primary">{formatCurrency(card.balance)}</p>
                      <p className="text-caption text-neutral mt-0.5">
                        {card.limitValue ? `Limit: ${formatCurrency(convertAmount(card.limitValue))}` : card.limit}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Recent Transfers */}
          <div className="lg:col-span-5">
            <div className="card p-5 lg:p-6 h-full flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-body font-semibold text-text-primary">Recent Transfers</h3>
              </div>
              
              <div className="flex flex-col gap-0 flex-1">
                {recentTransfers.map((tx, i) => (
                  <div key={i} className="flex items-center justify-between py-4 border-b border-border last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-surface-muted flex items-center justify-center">
                        {tx.type === 'in' ? (
                          <ArrowDownRight size={18} className="text-primary" />
                        ) : (
                          <ArrowUpRight size={18} className="text-neutral-dark" />
                        )}
                      </div>
                      <div>
                        <p className="text-body-sm font-medium text-text-primary">{tx.name}</p>
                        <p className="text-caption text-neutral mt-0.5">{tx.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-body-sm font-semibold ${tx.type === 'in' ? 'text-primary' : 'text-text-primary'}`}>
                        {tx.type === 'in' ? '+' : '-'}{formatCurrency(tx.amount)}
                      </p>
                      <p className="text-[10px] text-neutral mt-1">{tx.status}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-4 pt-4 border-t border-border flex justify-center">
                <button className="text-primary text-body-sm font-semibold">View All Activity</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
