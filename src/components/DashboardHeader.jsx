import { formatCompactCurrency } from '../utils/finance'

function DashboardHeader({ role, onRoleChange, summary, transactionCount }) {
  return (
    <header className="rounded-[2rem] border border-white/10 bg-slate-950/80 px-6 py-6 text-white shadow-2xl shadow-slate-950/20 backdrop-blur sm:px-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">
            Personal finance command center
          </span>
          <h1 className="mt-4 font-['Space_Grotesk','Aptos_Display','Trebuchet_MS',sans-serif] text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Finance Dashboard UI
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
            Track your balance, explore transaction activity, and surface spending
            patterns with a clean React and Tailwind interface powered by static data.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Current role</p>
            <select
              value={role}
              onChange={(event) => onRoleChange(event.target.value)}
              className="mt-3 w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
            >
              <option value="viewer">Viewer</option>
              <option value="admin">Admin</option>
            </select>
            <p className="mt-2 text-xs text-slate-400">
              {role === 'viewer'
                ? 'Viewer mode is read-only.'
                : 'Admin mode can add and edit transactions.'}
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-emerald-100/80">Snapshot</p>
            <p className="mt-3 text-2xl font-semibold text-white">
              {formatCompactCurrency(summary.balance)}
            </p>
            <p className="mt-2 text-xs text-emerald-100/80">
              Net position after {transactionCount} recorded transactions
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}

export default DashboardHeader
