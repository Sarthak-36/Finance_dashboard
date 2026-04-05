import EmptyState from './EmptyState'
import { formatCurrency } from '../utils/finance'

function SpendingBreakdownChart({ spendingBreakdown }) {
  if (!spendingBreakdown.length) {
    return (
      <EmptyState
        title="No expense data yet"
        description="Create at least one expense transaction to see how spending is distributed."
      />
    )
  }

  return (
    <div className="mt-8 space-y-5">
      {spendingBreakdown.map((item, index) => (
        <div key={item.category}>
          <div className="mb-2 flex items-center justify-between gap-3">
            <div>
              <p className="font-medium text-slate-800">{item.category}</p>
              <p className="text-xs text-slate-500">{item.percent.toFixed(1)}% of expenses</p>
            </div>
            <p className="text-sm font-semibold text-slate-900">
              {formatCurrency(item.amount)}
            </p>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full ${
                index % 4 === 0
                  ? 'bg-cyan-500'
                  : index % 4 === 1
                    ? 'bg-emerald-500'
                    : index % 4 === 2
                      ? 'bg-violet-500'
                      : 'bg-orange-500'
              }`}
              style={{ width: `${Math.max(item.percent, 6)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

export default SpendingBreakdownChart
