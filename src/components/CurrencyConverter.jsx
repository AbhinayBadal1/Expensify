// src/components/CurrencyConverter.jsx
import { useState, useEffect, useCallback } from 'react';
import { RefreshCw, ArrowRight, AlertCircle, Wifi, WifiOff } from 'lucide-react';
import { fetchExchangeRate, SUPPORTED_CURRENCIES } from '../services/currency';
import { formatCurrency } from '../utils/formatters';

export default function CurrencyConverter({ totalAmount = 0, baseCurrency = 'USD' }) {
  const [fromCurrency, setFromCurrency] = useState(baseCurrency);
  const [toCurrency, setToCurrency] = useState(baseCurrency === 'USD' ? 'INR' : 'USD');
  const [customAmount, setCustomAmount] = useState('');
  const [rate, setRate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const sourceAmount = customAmount ? parseFloat(customAmount) : totalAmount;

  const fetchRate = useCallback(async () => {
    if (fromCurrency === toCurrency) {
      setRate(1);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const r = await fetchExchangeRate(fromCurrency, toCurrency);
      setRate(r);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err.message || 'Failed to fetch exchange rate');
    } finally {
      setLoading(false);
    }
  }, [fromCurrency, toCurrency]);

  useEffect(() => {
    fetchRate();
  }, [fetchRate]);

  const convertedAmount = rate !== null && !isNaN(sourceAmount) ? sourceAmount * rate : null;

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const fromInfo = SUPPORTED_CURRENCIES.find(c => c.code === fromCurrency);
  const toInfo = SUPPORTED_CURRENCIES.find(c => c.code === toCurrency);

  return (
    <div className="card p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
            <span className="text-base">💱</span>
          </div>
          <h3 className="text-body font-semibold text-text-primary">Currency Converter</h3>
        </div>

        <button
          id="refresh-rate-btn"
          onClick={fetchRate}
          disabled={loading}
          className="btn-ghost p-2 rounded-lg"
          title="Refresh rate"
        >
          <RefreshCw size={15} className={`text-neutral ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Custom amount input */}
      <div className="mb-4">
        <label className="label" htmlFor="convert-amount">
          Amount to convert
          <span className="text-caption text-neutral font-normal ml-1">(leave blank to use total)</span>
        </label>
        <input
          id="convert-amount"
          type="number"
          value={customAmount}
          onChange={e => setCustomAmount(e.target.value)}
          placeholder={`${totalAmount.toFixed(2)} (total expenses)`}
          className="input"
          min="0"
          step="0.01"
        />
      </div>

      {/* Currency selectors */}
      <div className="flex flex-col gap-3 mb-6">
        <div className="w-full">
          <label className="label" htmlFor="from-currency">From</label>
          <select
            id="from-currency"
            value={fromCurrency}
            onChange={e => setFromCurrency(e.target.value)}
            className="select"
          >
            {SUPPORTED_CURRENCIES.map(c => (
              <option key={c.code} value={c.code}>
                {c.flag} {c.code} — {c.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex justify-center -my-1 relative z-10">
          <button
            onClick={swapCurrencies}
            className="w-10 h-10 flex items-center justify-center rounded-full border border-border bg-white shadow-sm hover:bg-primary-50 hover:border-primary hover:text-primary transition-all duration-200"
            title="Swap currencies"
          >
            <RefreshCw size={14} className="rotate-90" />
          </button>
        </div>

        <div className="w-full">
          <label className="label" htmlFor="to-currency">To</label>
          <select
            id="to-currency"
            value={toCurrency}
            onChange={e => setToCurrency(e.target.value)}
            className="select"
          >
            {SUPPORTED_CURRENCIES.map(c => (
              <option key={c.code} value={c.code}>
                {c.flag} {c.code} — {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Result */}
      <div className={`rounded-2xl p-4 transition-all ${
        error ? 'bg-red-50 border border-red-100' : 'bg-primary-50 border border-primary/10'
      }`}>
        {loading ? (
          <div className="flex items-center gap-3 py-2">
            <div className="w-5 h-5 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
            <p className="text-body-sm text-neutral animate-pulse-soft">Fetching live rate...</p>
          </div>
        ) : error ? (
          <div className="flex items-start gap-2">
            <WifiOff size={16} className="text-red-500 mt-0.5 shrink-0" />
            <div>
              <p className="text-body-sm font-medium text-red-600">Failed to fetch rate</p>
              <p className="text-caption text-red-500 mt-0.5">{error}</p>
              <button
                onClick={fetchRate}
                className="text-caption font-semibold text-red-600 underline mt-1"
              >
                Try again
              </button>
            </div>
          </div>
        ) : convertedAmount !== null ? (
          <div>
            <p className="text-caption text-neutral mb-1">
              {fromInfo?.flag} {formatCurrency(sourceAmount, fromCurrency)} equals
            </p>
            <p className="text-h2 font-bold text-text-primary">
              {toInfo?.symbol}{convertedAmount.toLocaleString('en-US', { maximumFractionDigits: 2 })}
              <span className="text-body font-medium text-neutral ml-2">{toCurrency}</span>
            </p>
            {rate && (
              <p className="text-caption text-neutral mt-2">
                1 {fromCurrency} = {rate.toFixed(4)} {toCurrency}
                {lastUpdated && (
                  <span className="ml-1">· Updated {lastUpdated.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                )}
              </p>
            )}
          </div>
        ) : (
          <p className="text-body-sm text-neutral py-1">Enter an amount above to convert</p>
        )}
      </div>

      {/* Powered by */}
      <p className="text-caption text-neutral text-center mt-3 flex items-center justify-center gap-1">
        <Wifi size={10} className="text-primary" />
        Powered by{' '}
        <a
          href="https://frankfurter.app"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline font-medium"
        >
          Frankfurter.app
        </a>
        · Live rates
      </p>
    </div>
  );
}
