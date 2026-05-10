// src/components/MobileNav.jsx
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Receipt, BarChart2, Wallet as WalletIcon, CreditCard } from 'lucide-react';

const NAV_ITEMS = [
  { path: '/', label: 'Home', icon: LayoutDashboard },
  { path: '/transactions', label: 'Expenses', icon: Receipt },
  { path: '/budgets', label: 'Budgets', icon: WalletIcon },
  { path: '/analytics', label: 'Analytics', icon: BarChart2 },
  { path: '/wallet', label: 'Wallet', icon: CreditCard },
];

export default function MobileNav() {
  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-white border-t border-border">
      <div className="flex items-stretch h-16 px-2">
        {NAV_ITEMS.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center justify-center gap-1 transition-colors duration-200 ${isActive ? 'text-primary' : 'text-neutral'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className={`w-10 h-7 flex items-center justify-center rounded-full transition-colors duration-200 ${isActive ? 'bg-primary-50' : ''}`}>
                  <Icon size={20} strokeWidth={isActive ? 2.5 : 1.75} />
                </div>
                <span className={`text-[10px] font-medium leading-none ${isActive ? 'font-semibold' : ''}`}>
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
      {/* Safe area spacer for iOS */}
      <div className="h-[env(safe-area-inset-bottom)] bg-surface" />
    </nav>
  );
}
