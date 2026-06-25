function StatCard({ label, value, helper, tone = 'neutral' }) {
  const toneClass = {
    green: 'border-red-600',
    blue: 'border-red-500',
    orange: 'border-red-700',
    pink: 'border-red-400',
    neutral: 'border-zinc-700',
  }

  return (
    <article className={`grid min-h-32 content-between rounded-lg border border-zinc-800 border-l-4 bg-zinc-950 p-5 shadow-xl shadow-black/30 ${toneClass[tone] || toneClass.neutral}`}>
      <span className="text-sm font-semibold text-zinc-500">{label}</span>
      <strong className="text-2xl font-black text-white sm:text-3xl">{value}</strong>
      <small className="text-sm text-zinc-400">{helper}</small>
    </article>
  )
}

export default StatCard
