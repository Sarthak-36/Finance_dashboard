import EmptyState from './EmptyState'
import { formatCurrency, formatDate } from '../utils/finance'

function TransactionTable({ transactions, role, onEdit }) {
  if (!transactions.length) {
    return (
      <EmptyState
        title="No matching transactions"
        description="Adjust the filters or add a new transaction to populate this section."
      />
    )
  }

  return (
    <div className="overflow-hidden rounded-[1.5rem] border border-slate-200">
      <div className="hidden grid-cols-[1.2fr_1fr_0.9fr_0.8fr_0.8fr] gap-4 bg-slate-50 px-5 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-slate-500 md:grid">
        <span>Details</span>
        <span>Date</span>
        <span>Category</span>
        <span>Type</span>
        <span className="text-right">Amount</span>
      </div>

      <div className="divide-y divide-slate-200">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className="grid gap-3 px-5 py-4 transition hover:bg-slate-50 md:grid-cols-[1.2fr_1fr_0.9fr_0.8fr_0.8fr_auto] md:items-center"
          >
            <div>
              <p className="font-medium text-slate-900">{transaction.title}</p>
              <p className="text-xs text-slate-500">{transaction.note}</p>
            </div>
            <p className="text-sm text-slate-600">{formatDate(transaction.date)}</p>
            <p className="text-sm text-slate-700">{transaction.category}</p>
            <span
              className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                transaction.type === 'income'
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-rose-100 text-rose-700'
              }`}
            >
              {transaction.type}
            </span>
            <p
              className={`text-sm font-semibold md:text-right ${
                transaction.type === 'income' ? 'text-emerald-600' : 'text-slate-900'
              }`}
            >
              {transaction.type === 'income' ? '+' : '-'}
              {formatCurrency(transaction.amount)}
            </p>
            {role === 'admin' ? (
              <button
                type="button"
                onClick={() => onEdit(transaction)}
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700 transition hover:border-slate-950 hover:text-slate-950"
              >
                Edit
              </button>
            ) : (
              <span className="text-xs text-slate-400">Read only</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default TransactionTable
