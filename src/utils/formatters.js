// src/utils/formatters.js

let globalFallbackCurrency = 'USD';

export const setGlobalFallbackCurrency = (currency) => {
  globalFallbackCurrency = currency;
};

/**
 * Format a number as currency
 * @param {number} amount
 * @param {string} currency - ISO 4217 code
 * @param {string} locale
 */
export const formatCurrency = (amount, currency, locale = 'en-US') => {
  if (isNaN(amount) || amount === null || amount === undefined) return '—';
  const finalCurrency = currency || globalFallbackCurrency;
  
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: finalCurrency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

/**
 * Format a number as compact currency (e.g. $1.2K)
 */
export const formatCurrencyCompact = (amount, currency) => {
  const finalCurrency = currency || globalFallbackCurrency;
  if (Math.abs(amount) >= 1000) {
    return `${finalCurrency === 'USD' ? '$' : finalCurrency === 'INR' ? '₹' : finalCurrency} ${(amount / 1000).toFixed(1)}K`;
  }
  return formatCurrency(amount, finalCurrency);
};

/**
 * Format a date string as a human-readable relative or absolute date
 */
export const formatDate = (dateString, style = 'medium') => {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return '—';

  const now = new Date();
  const diff = now - date;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (style === 'relative') {
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days}d ago`;
    if (days < 30) return `${Math.floor(days / 7)}w ago`;
  }

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: days > 300 ? 'numeric' : undefined,
  });
};

/**
 * Get today's full date string
 */
export const getTodayFormatted = () => {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
};

/**
 * Category metadata: color, background, icon name, label
 */
export const CATEGORY_META = {
  Income: {
    label: 'Income',
    color: 'text-primary-700',
    bg: 'bg-primary-100',
    border: 'border-primary-200',
    dot: 'bg-primary',
    icon: '💰',
    barColor: '#4A7200',
  },
  Food: {
    label: 'Food & Dining',
    color: 'text-primary',
    bg: 'bg-primary-50',
    border: 'border-primary-100',
    dot: 'bg-primary',
    icon: '🍽️',
    barColor: '#5B8C00',
  },
  Travel: {
    label: 'Travel',
    color: 'text-neutral',
    bg: 'bg-surface-muted',
    border: 'border-border',
    dot: 'bg-neutral',
    icon: '✈️',
    barColor: '#75786C',
  },
  Marketing: {
    label: 'Marketing',
    color: 'text-tertiary',
    bg: 'bg-tertiary/10',
    border: 'border-tertiary/20',
    dot: 'bg-tertiary',
    icon: '📣',
    barColor: '#C056B0',
  },
  Utilities: {
    label: 'Utilities',
    color: 'text-primary-700',
    bg: 'bg-primary-100',
    border: 'border-primary-200',
    dot: 'bg-primary-600',
    icon: '⚡',
    barColor: '#4A7200',
  },
  Other: {
    label: 'Other',
    color: 'text-neutral-dark',
    bg: 'bg-neutral-100',
    border: 'border-neutral-200',
    dot: 'bg-neutral-500',
    icon: '📦',
    barColor: '#515449',
  },
};

export const getCategoryMeta = (category) =>
  CATEGORY_META[category] || CATEGORY_META['Other'];

export const CATEGORIES = Object.keys(CATEGORY_META);

/**
 * Calculate category totals from an array of expenses
 */
export const getCategoryTotals = (expenses) => {
  const totals = {};
  expenses.forEach(({ category, amount }) => {
    totals[category] = (totals[category] || 0) + amount;
  });
  return totals;
};

/**
 * Get current month name
 */
export const getCurrentMonth = () =>
  new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
