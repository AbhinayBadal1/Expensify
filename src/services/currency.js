// src/services/currency.js

const API_BASE = 'https://open.er-api.com/v6/latest';

export const SUPPORTED_CURRENCIES = [
  { code: 'USD', label: 'US Dollar', symbol: '$', flag: '🇺🇸' },
  { code: 'EUR', label: 'Euro', symbol: '€', flag: '🇪🇺' },
  { code: 'GBP', label: 'British Pound', symbol: '£', flag: '🇬🇧' },
  { code: 'INR', label: 'Indian Rupee', symbol: '₹', flag: '🇮🇳' },
];

/**
 * Fetches the latest exchange rate from one currency to another.
 * @param {string} from - Base currency (e.g. 'USD')
 * @param {string} to   - Target currency (e.g. 'INR')
 * @returns {Promise<number>} exchange rate
 */
export const fetchExchangeRate = async (from, to) => {
  if (from === to) return 1;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch(`${API_BASE}/${from}`, { signal: controller.signal });
    clearTimeout(timeout);

    if (!res.ok) throw new Error(`API Error: ${res.status}`);

    const data = await res.json();
    const rate = data?.rates?.[to];
    if (!rate) throw new Error('Rate not found in response');

    return rate;
  } catch (err) {
    clearTimeout(timeout);
    if (err.name === 'AbortError') {
      throw new Error('Request timed out. Please try again.');
    }
    throw err;
  }
};

/**
 * Fetches all available rates from a base currency at once.
 */
export const fetchAllRates = async (from = 'USD') => {
  const res = await fetch(`${API_BASE}/${from}`);
  if (!res.ok) throw new Error(`API Error: ${res.status}`);
  const data = await res.json();
  return { [from]: 1, ...data.rates };
};
