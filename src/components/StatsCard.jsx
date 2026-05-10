// src/components/StatsCard.jsx
import { TrendingUp, TrendingDown } from 'lucide-react';

/**
 * StatsCard - A premium metric card with trend indicator
 * @param {string} title - Card title
 * @param {string} value - Primary displayed value
 * @param {string} subtitle - Secondary info
 * @param {React.ReactNode} icon - Icon element
 * @param {string} iconBg - Tailwind bg class for icon container
 * @param {string} iconColor - Tailwind color class for icon
 * @param {number} trend - Percentage change (positive = up, negative = down)
 * @param {string} trendLabel - Label for trend
 */
export default function StatsCard({
  title,
  value,
  subtitle,
  icon,
  iconBg = 'bg-primary-50',
  iconColor = 'text-primary',
  trend,
  trendLabel,
  accent = false,
}) {
  const isPositive = trend > 0;
  const isNeutral = trend === undefined || trend === null;

  return (
    <div className={`card-hover p-5 animate-in ${accent ? 'border-primary/20' : ''}`}>
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className={`w-10 h-10 ${iconBg} rounded-xl flex items-center justify-center shrink-0`}>
          <span className={iconColor}>{icon}</span>
        </div>

        {!isNeutral && (
          <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-caption font-semibold ${isPositive
              ? 'bg-green-50 text-green-600'
              : 'bg-red-50 text-red-500'
            }`}>
            {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>

      <div>
        <p className="text-caption text-neutral font-medium mb-1">{title}</p>
        <p className="text-h2 font-bold text-text-primary tracking-tight">{value}</p>
        {subtitle && (
          <p className="text-caption text-neutral mt-1">{subtitle}</p>
        )}
        {trendLabel && (
          <p className="text-caption text-neutral mt-1">{trendLabel}</p>
        )}
      </div>
    </div>
  );
}
