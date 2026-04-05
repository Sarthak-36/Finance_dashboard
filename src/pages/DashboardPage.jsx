import { useMemo, useState } from 'react'
import DashboardHeader from '../components/DashboardHeader'
import SummaryCard from '../components/SummaryCard'
import BalanceTrendChart from '../components/BalanceTrendChart'
import SpendingBreakdownChart from '../components/SpendingBreakdownChart'
import FilterBar from '../components/FilterBar'
import TransactionTable from '../components/TransactionTable'
import TransactionModal from '../components/TransactionModal'
import InsightsPanel from '../components/InsightsPanel'
import RoleSummaryPanel from '../components/RoleSummaryPanel'
import { defaultTransactionDraft, initialTransactions } from '../data/transactions'
import useLocalStorageState from '../hooks/useLocalStorageState'
import {
  buildInsights,
  buildMonthlyTrend,
  buildSpendingBreakdown,
  buildSummary,
  formatCurrency,
  getTrendPoints,
  sortTransactions,
} from '../utils/finance'
import { storageKeys } from '../utils/storage'

function DashboardPage() {
  const [role, setRole] = useLocalStorageState(storageKeys.role, 'viewer')
  const [transactions, setTransactions] = useLocalStorageState(
    storageKeys.transactions,
    initialTransactions,
  )
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [sortBy, setSortBy] = useState('latest')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [draft, setDraft] = useState(defaultTransactionDraft)

  const categories = useMemo(
    () => ['all', ...new Set(transactions.map((transaction) => transaction.category))],
    [transactions],
  )

  const filteredTransactions = useMemo(() => {
    const searchValue = search.trim().toLowerCase()
    const visibleTransactions = transactions.filter((transaction) => {
      const matchesSearch =
        !searchValue ||
        [transaction.title, transaction.category, transaction.note].some((value) =>
          value.toLowerCase().includes(searchValue),
        )

      return (
        matchesSearch &&
        (typeFilter === 'all' || transaction.type === typeFilter) &&
        (categoryFilter === 'all' || transaction.category === categoryFilter)
      )
    })

    return sortTransactions(visibleTransactions, sortBy)
  }, [transactions, search, typeFilter, categoryFilter, sortBy])

  const summary = useMemo(() => buildSummary(transactions), [transactions])
  const monthlyTrend = useMemo(() => buildMonthlyTrend(transactions), [transactions])
  const spendingBreakdown = useMemo(
    () => buildSpendingBreakdown(transactions),
    [transactions],
  )
  const insights = useMemo(
    () => buildInsights({ transactions, monthlyTrend, spendingBreakdown, summary }),
    [transactions, monthlyTrend, spendingBreakdown, summary],
  )
  const trendPoints = useMemo(() => getTrendPoints(monthlyTrend), [monthlyTrend])

  function openCreateModal() {
    setEditingId(null)
    setDraft(defaultTransactionDraft)
    setIsModalOpen(true)
  }

  function openEditModal(transaction) {
    setEditingId(transaction.id)
    setDraft({
      title: transaction.title,
      date: transaction.date,
      amount: String(transaction.amount),
      category: transaction.category,
      type: transaction.type,
      note: transaction.note,
    })
    setIsModalOpen(true)
  }

  function handleDraftChange(key, value) {
    setDraft((currentDraft) => ({ ...currentDraft, [key]: value }))
  }

  function handleSaveTransaction() {
    if (!draft.title.trim() || !draft.category.trim() || !draft.date || Number(draft.amount) <= 0) {
      return
    }

    const payload = {
      title: draft.title.trim(),
      date: draft.date,
      amount: Number(draft.amount),
      category: draft.category.trim(),
      type: draft.type,
      note: draft.note.trim(),
    }

    if (editingId) {
      setTransactions((currentTransactions) =>
        currentTransactions.map((transaction) =>
          transaction.id === editingId ? { ...transaction, ...payload } : transaction,
        ),
      )
    } else {
      setTransactions((currentTransactions) => [
        { id: `txn-${crypto.randomUUID()}`, ...payload },
        ...currentTransactions,
      ])
    }

    setIsModalOpen(false)
    setEditingId(null)
    setDraft(defaultTransactionDraft)
  }

  return (
    <div className="min-h-screen text-slate-900">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <DashboardHeader
          role={role}
          onRoleChange={setRole}
          summary={summary}
          transactionCount={transactions.length}
        />

        <main className="mt-6 grid gap-6 pb-6 lg:grid-cols-[1.4fr_0.9fr]">
          <section className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <SummaryCard
                label="Total Balance"
                value={formatCurrency(summary.balance)}
                caption={`${summary.savingsRate.toFixed(0)}% savings rate`}
                accent="from-cyan-500 to-blue-500"
              />
              <SummaryCard
                label="Income"
                value={formatCurrency(summary.income)}
                caption="All credited inflows"
                accent="from-emerald-500 to-teal-500"
              />
              <SummaryCard
                label="Expenses"
                value={formatCurrency(summary.expenses)}
                caption="Tracked outgoing spend"
                accent="from-rose-500 to-orange-500"
              />
              <SummaryCard
                label="Transactions"
                value={String(transactions.length)}
                caption="Static data with local persistence"
                accent="from-violet-500 to-fuchsia-500"
              />
            </div>

            <div className="grid gap-6 xl:grid-cols-[1.3fr_0.9fr]">
              <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/80">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-slate-500">Balance trend</p>
                    <h2 className="mt-1 text-2xl font-semibold text-slate-950">
                      Time-based visualization
                    </h2>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                    4 month view
                  </span>
                </div>
                <BalanceTrendChart monthlyTrend={monthlyTrend} trendPoints={trendPoints} />
              </div>

              <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/80">
                <p className="text-sm font-medium text-slate-500">Spending breakdown</p>
                <h2 className="mt-1 text-2xl font-semibold text-slate-950">
                  Categorical visualization
                </h2>
                <SpendingBreakdownChart spendingBreakdown={spendingBreakdown} />
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/80">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">Transactions</p>
                  <h2 className="mt-1 text-2xl font-semibold text-slate-950">
                    Explore and manage activity
                  </h2>
                </div>
                {role === 'admin' && (
                  <button
                    type="button"
                    onClick={openCreateModal}
                    className="inline-flex items-center justify-center rounded-2xl bg-slate-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
                  >
                    Add transaction
                  </button>
                )}
              </div>

              <FilterBar
                search={search}
                onSearchChange={setSearch}
                typeFilter={typeFilter}
                onTypeFilterChange={setTypeFilter}
                categoryFilter={categoryFilter}
                onCategoryFilterChange={setCategoryFilter}
                sortBy={sortBy}
                onSortByChange={setSortBy}
                categories={categories}
              />

              <div className="mt-6">
                <TransactionTable
                  transactions={filteredTransactions}
                  role={role}
                  onEdit={openEditModal}
                />
              </div>
            </div>
          </section>

          <aside className="space-y-6">
            <InsightsPanel insights={insights} />
            <RoleSummaryPanel />
          </aside>
        </main>
      </div>

      {role === 'admin' && (
        <TransactionModal
          isOpen={isModalOpen}
          draft={draft}
          editingId={editingId}
          onClose={() => setIsModalOpen(false)}
          onDraftChange={handleDraftChange}
          onSave={handleSaveTransaction}
        />
      )}
    </div>
  )
}

export default DashboardPage
