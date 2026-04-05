function RoleSummaryPanel() {
  return (
    <div className="space-y-6">
      <div className="rounded-[1.75rem] border border-slate-900 bg-slate-900 p-6 text-white shadow-2xl shadow-slate-950/30">
        <p className="text-sm font-medium text-slate-400">Role-based behavior</p>
        <h2 className="mt-1 text-2xl font-semibold">Demo access control</h2>
        <div className="mt-6 space-y-4 text-sm text-slate-300">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="font-medium text-white">Viewer</p>
            <p className="mt-2">
              Can inspect summaries, visualizations, insights, and transaction history.
            </p>
          </div>
          <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4">
            <p className="font-medium text-white">Admin</p>
            <p className="mt-2">
              Can add new transactions and edit existing entries directly from the dashboard.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/80">
        <p className="text-sm font-medium text-slate-500">Empty-state readiness</p>
        <h2 className="mt-1 text-2xl font-semibold text-slate-950">Graceful handling</h2>
        <ul className="mt-6 space-y-3 text-sm leading-6 text-slate-600">
          <li>Filtering can intentionally produce a no-data transactions state.</li>
          <li>Charts swap to guidance cards when there is no supporting data.</li>
          <li>Transactions and role are persisted in local storage for repeat demos.</li>
        </ul>
      </div>
    </div>
  )
}

export default RoleSummaryPanel
