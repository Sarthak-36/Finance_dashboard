function SummaryCard({ label, value, caption, accent }) {
  return (
    <article className="rounded-[1.5rem] border border-white/10 bg-white/90 p-5 shadow-lg shadow-slate-300/30 backdrop-blur">
      <div className={`h-1.5 w-20 rounded-full bg-gradient-to-r ${accent}`} />
      <p className="mt-4 text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">{value}</p>
      <p className="mt-2 text-xs text-slate-500">{caption}</p>
    </article>
  )
}

export default SummaryCard
