const monthFormatter = new Intl.DateTimeFormat('en-IN', { month: 'short' })
const fullDateFormatter = new Intl.DateTimeFormat('en-IN', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
})

export function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatCompactCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value)
}

export function formatDate(value) {
  return fullDateFormatter.format(new Date(value))
}

export function buildSummary(transactions) {
  const income = transactions
    .filter((transaction) => transaction.type === 'income')
    .reduce((total, transaction) => total + transaction.amount, 0)
  const expenses = transactions
    .filter((transaction) => transaction.type === 'expense')
    .reduce((total, transaction) => total + transaction.amount, 0)

  return {
    income,
    expenses,
    balance: income - expenses,
    savingsRate: income ? ((income - expenses) / income) * 100 : 0,
  }
}

export function buildMonthlyTrend(transactions) {
  const monthlyMap = new Map()

  transactions
    .slice()
    .sort((left, right) => new Date(left.date) - new Date(right.date))
    .forEach((transaction) => {
      const date = new Date(transaction.date)
      const key = `${date.getFullYear()}-${date.getMonth()}`
      const entry = monthlyMap.get(key) || {
        label: monthFormatter.format(date),
        net: 0,
        income: 0,
        expenses: 0,
      }

      if (transaction.type === 'income') {
        entry.income += transaction.amount
        entry.net += transaction.amount
      } else {
        entry.expenses += transaction.amount
        entry.net -= transaction.amount
      }

      monthlyMap.set(key, entry)
    })

  let runningBalance = 0

  return Array.from(monthlyMap.values()).map((entry) => {
    runningBalance += entry.net
    return { ...entry, balance: runningBalance }
  })
}

export function buildSpendingBreakdown(transactions) {
  const expenseTransactions = transactions.filter(
    (transaction) => transaction.type === 'expense',
  )
  const totalExpenses = expenseTransactions.reduce(
    (total, transaction) => total + transaction.amount,
    0,
  )

  return Object.entries(
    expenseTransactions.reduce((accumulator, transaction) => {
      accumulator[transaction.category] =
        (accumulator[transaction.category] || 0) + transaction.amount
      return accumulator
    }, {}),
  )
    .map(([category, amount]) => ({
      category,
      amount,
      percent: totalExpenses ? (amount / totalExpenses) * 100 : 0,
    }))
    .sort((left, right) => right.amount - left.amount)
}

export function buildInsights({ transactions, monthlyTrend, spendingBreakdown, summary }) {
  const topCategory = spendingBreakdown[0]
  const latestMonth = monthlyTrend.at(-1)
  const previousMonth = monthlyTrend.at(-2)
  const monthlyChange =
    latestMonth && previousMonth ? latestMonth.expenses - previousMonth.expenses : 0
  const averageExpense =
    monthlyTrend.length > 0
      ? transactions
          .filter((transaction) => transaction.type === 'expense')
          .reduce((total, transaction) => total + transaction.amount, 0) /
        monthlyTrend.length
      : 0

  return {
    topCategory: topCategory
      ? `${topCategory.category} leads spending at ${formatCurrency(topCategory.amount)}`
      : 'Add expense data to reveal category trends.',
    monthComparison:
      latestMonth && previousMonth
        ? monthlyChange > 0
          ? `Spending is up by ${formatCurrency(monthlyChange)} compared with last month.`
          : `Spending is down by ${formatCurrency(Math.abs(monthlyChange))} compared with last month.`
        : 'Add data across multiple months to unlock comparisons.',
    observation:
      summary.savingsRate >= 35
        ? `Savings rate is ${summary.savingsRate.toFixed(0)}%, which signals healthy room for investing.`
        : `Average monthly expense is ${formatCurrency(averageExpense)}. Consider trimming flexible categories.`,
  }
}

export function getTrendPoints(monthlyTrend) {
  if (!monthlyTrend.length) return ''

  const width = 360
  const height = 180
  const maxBalance = Math.max(...monthlyTrend.map((point) => point.balance), 1)
  const minBalance = Math.min(...monthlyTrend.map((point) => point.balance), 0)
  const range = maxBalance - minBalance || 1

  return monthlyTrend
    .map((point, index) => {
      const x = (index / Math.max(monthlyTrend.length - 1, 1)) * width
      const y = height - ((point.balance - minBalance) / range) * height
      return `${x},${y}`
    })
    .join(' ')
}

export function sortTransactions(transactions, sortBy) {
  return transactions.slice().sort((left, right) => {
    if (sortBy === 'latest') {
      return new Date(right.date) - new Date(left.date)
    }
    if (sortBy === 'oldest') {
      return new Date(left.date) - new Date(right.date)
    }
    if (sortBy === 'highest') {
      return right.amount - left.amount
    }
    return left.amount - right.amount
  })
}
