// src/App.jsx
import { useState, useEffect, useMemo } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Analytics from './pages/Analytics';
import Budgets from './pages/Budgets';
import Wallet from './pages/Wallet';
import Settings from './pages/Settings';
import { fetchAllRates } from './services/currency';
import { setGlobalFallbackCurrency } from './utils/formatters';

const STORAGE_KEY = 'expensify_expenses_v2';
const PROFILE_KEY = 'expensify_profile';

const DEFAULT_EXPENSES = [
  {
    id: '1',
    name: 'Whole Foods Market',
    amount: 64.80,
    category: 'Food',
    currency: 'USD',
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    name: 'Delta Airlines — NYC Trip',
    amount: 320.50,
    category: 'Travel',
    currency: 'USD',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    name: 'Google Ads Campaign',
    amount: 150.00,
    category: 'Marketing',
    currency: 'USD',
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '4',
    name: 'Figma Pro Subscription',
    amount: 45.00,
    category: 'Utilities',
    currency: 'USD',
    date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '5',
    name: 'Starbucks',
    amount: 8.50,
    category: 'Food',
    currency: 'USD',
    date: new Date(Date.now() - 0.5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '6',
    name: 'Meta Ads — Product Launch',
    amount: 200.00,
    category: 'Marketing',
    currency: 'USD',
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '7',
    name: 'Notion Workspace',
    amount: 16.00,
    category: 'Utilities',
    currency: 'USD',
    date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

const DEFAULT_PROFILE = {
  firstName: 'Alex',
  lastName: 'Mercer',
  email: 'alex@expensify.com',
  title: 'Web Dev Intern',
  currency: 'USD - US Dollar',
  timezone: '(GMT-08:00) Pacific Time',
  notifications: {
    push: true,
    email: false
  },
  accounts: [
    { id: 'a1', name: 'Chase Checking', last4: '4589', type: 'Checking' }
  ]
};

function loadExpenses() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore parse errors
  }
  return DEFAULT_EXPENSES;
}

function loadProfile() {
  try {
    const saved = localStorage.getItem(PROFILE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return DEFAULT_PROFILE;
}

export default function App() {
  const [expenses, setExpenses] = useState(loadExpenses);
  const [profile, setProfile] = useState(loadProfile);
  const [rates, setRates] = useState({});

  // Fetch exchange rates once on mount
  useEffect(() => {
    fetchAllRates('USD')
      .then(fetchedRates => setRates(fetchedRates))
      .catch(console.error);
  }, []);

  // Set the global format currency to whatever the user has chosen
  const userCurrencyCode = profile.currency.substring(0, 3);
  setGlobalFallbackCurrency(userCurrencyCode);

  // Convert all expenses to the user's chosen currency using live rates
  const displayExpenses = useMemo(() => {
    return expenses.map(e => {
      const fromCurr = e.currency || 'USD';
      let displayAmount = e.amount;
      
      // If the expense is in a different currency and we have rates loaded
      if (fromCurr !== userCurrencyCode && Object.keys(rates).length > 0) {
        const inUSD = e.amount / (rates[fromCurr] || 1);
        displayAmount = inUSD * (rates[userCurrencyCode] || 1);
      }
      
      return { 
        ...e, 
        amount: displayAmount, 
        currency: userCurrencyCode, 
        originalAmount: e.amount, 
        originalCurrency: fromCurr 
      };
    });
  }, [expenses, rates, userCurrencyCode]);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    } catch {
      // Storage might be full
    }
  }, [expenses]);

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    } catch {}
  }, [profile]);

  // When adding, we save the raw currency that was inputted in the form
  const handleAdd = (expense) => {
    setExpenses(prev => [expense, ...prev]);
  };

  const handleDelete = (id) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  const handleClearAll = () => {
    setExpenses([]);
  };

  const handleUpdateProfile = (newProfile) => {
    setProfile(prev => ({ ...prev, ...newProfile }));
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to log out and clear all data?')) {
      localStorage.clear();
      window.location.href = '/';
    }
  };

  return (
    <Routes>
      <Route path="/" element={<Layout profile={profile} />}>
        <Route
          index
          element={
            <Dashboard
              expenses={displayExpenses}
              onAdd={handleAdd}
              onDelete={handleDelete}
            />
          }
        />
        <Route
          path="transactions"
          element={
            <Transactions
              expenses={displayExpenses}
              onAdd={handleAdd}
              onDelete={handleDelete}
            />
          }
        />
        <Route
          path="analytics"
          element={<Analytics expenses={displayExpenses} />}
        />
        <Route
          path="budgets"
          element={<Budgets expenses={displayExpenses} rates={rates} currencyCode={userCurrencyCode} />}
        />
        <Route
          path="wallet"
          element={<Wallet rates={rates} currencyCode={userCurrencyCode} />}
        />
        <Route
          path="settings"
          element={
            <Settings
              expenses={displayExpenses}
              profile={profile}
              onUpdateProfile={handleUpdateProfile}
              onClearAll={handleClearAll}
              onLogout={handleLogout}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
