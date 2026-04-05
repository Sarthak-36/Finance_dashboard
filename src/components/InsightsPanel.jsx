import InsightCard from './InsightCard'

function InsightsPanel({ insights }) {
  return (
    <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/80">
      <p className="text-sm font-medium text-slate-500">Insights</p>
      <h2 className="mt-1 text-2xl font-semibold text-slate-950">
        Quick financial observations
      </h2>

      <div className="mt-6 space-y-4">
        <InsightCard title="Highest spending category" body={insights.topCategory} />
        <InsightCard title="Monthly comparison" body={insights.monthComparison} />
        <InsightCard title="Observation" body={insights.observation} />
      </div>
    </div>
  )
}

export default InsightsPanel
