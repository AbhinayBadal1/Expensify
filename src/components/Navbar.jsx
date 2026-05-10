// src/components/Navbar.jsx
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Receipt, BarChart2, Settings, TrendingUp, Wallet as WalletIcon, CreditCard
} from 'lucide-react';

const NAV_ITEMS = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/transactions', label: 'Transactions', icon: Receipt },
  { path: '/budgets', label: 'Budgets', icon: WalletIcon },
  { path: '/analytics', label: 'Analytics', icon: BarChart2 },
  { path: '/wallet', label: 'Wallet', icon: CreditCard },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export default function Navbar({ profile = {} }) {
  const { firstName = 'Alex', lastName = 'Mercer', title = 'Web Dev Intern' } = profile;
  const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  const fullName = `${firstName} ${lastName}`;

  return (
    <aside className="hidden lg:flex flex-col w-64 h-screen sticky top-0 bg-white border-r border-border px-4 py-6 shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-3 px-3 mb-10">
        <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
          <TrendingUp size={18} className="text-white" strokeWidth={2.5} />
        </div>
        <div>
          <span className="text-h4 font-bold text-text-primary tracking-tight">Expensify</span>
          <p className="text-caption text-neutral leading-none mt-0.5">Finance Tracker</p>
        </div>
      </div>

      {/* Nav links */}
      <nav className="flex flex-col gap-1 flex-1">
        {NAV_ITEMS.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) =>
              `nav-link ${isActive ? 'nav-link-active' : ''}`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom section */}
      <div className="mt-auto pt-6 border-t border-border">
        <div className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-surface-muted transition-colors cursor-pointer">
          <div className="w-9 h-9 bg-primary-50 rounded-xl flex items-center justify-center">
            <span className="text-body-sm font-bold text-primary">{initials}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-body-sm font-semibold text-text-primary truncate">{fullName}</p>
            <p className="text-caption text-neutral truncate">{title}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
