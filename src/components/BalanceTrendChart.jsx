import EmptyState from './EmptyState'
import { formatCompactCurrency } from '../utils/finance'

function BalanceTrendChart({ monthlyTrend, trendPoints }) {
  if (!monthlyTrend.length) {
    return (
      <EmptyState
        title="No trend data yet"
        description="Add a few dated transactions to unlock the balance trend."
      />
    )
  }

  const balances = monthlyTrend.map((entry) => entry.balance)
  const maxBalance = Math.max(...balances, 1)
  const minBalance = Math.min(...balances, 0)
  const range = maxBalance - minBalance || 1

  return (
    <div className="mt-8">
      <svg viewBox="0 0 360 220" className="h-56 w-full overflow-visible">
        <defs>
          <linearGradient id="trendLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3].map((step) => (
          <line
            key={step}
            x1="0"
            x2="360"
            y1={20 + step * 45}
            y2={20 + step * 45}
            stroke="#e2e8f0"
            strokeDasharray="4 6"
          />
        ))}
        <polyline
          fill="none"
          stroke="url(#trendLine)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={trendPoints}
        />
        {monthlyTrend.map((point, index) => {
          const x = (index / Math.max(monthlyTrend.length - 1, 1)) * 360
          const y = 180 - ((point.balance - minBalance) / range) * 180

          return (
            <g key={point.label}>
              <circle cx={x} cy={y} r="7" fill="#0f172a" stroke="#67e8f9" strokeWidth="3" />
              <text
                x={x}
                y="208"
                textAnchor="middle"
                className="fill-slate-500 text-xs font-medium"
              >
                {point.label}
              </text>
            </g>
          )
        })}
      </svg>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {monthlyTrend.map((point) => (
          <div key={point.label} className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs uppercase tracking-[0.25em] text-slate-400">{point.label}</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">
              {formatCompactCurrency(point.balance)}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Income {formatCompactCurrency(point.income)} / Expense{' '}
              {formatCompactCurrency(point.expenses)}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BalanceTrendChart
