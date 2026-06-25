import { formatNumber } from '../utils/dashboardFormatters'

function ContentStatus({ summary }) {
  return (
    <article className="rounded-lg border border-zinc-800 bg-zinc-950 p-5 shadow-xl shadow-black/30">
      <div>
        <p className="mb-1.5 text-xs font-black uppercase tracking-widest text-red-500">System</p>
        <h2 className="text-xl font-black text-white">Content status</h2>
      </div>
      <div className="mt-5 grid gap-3">
        <div className="flex justify-between gap-3 rounded-lg bg-black px-4 py-3"><span className="text-sm text-zinc-500">Users</span><strong className="text-white">{formatNumber(summary.totalUsers)}</strong></div>
        <div className="flex justify-between gap-3 rounded-lg bg-black px-4 py-3"><span className="text-sm text-zinc-500">Movies</span><strong className="text-white">{formatNumber(summary.totalMovies)}</strong></div>
        <div className="flex justify-between gap-3 rounded-lg bg-black px-4 py-3"><span className="text-sm text-zinc-500">Halls</span><strong className="text-white">{formatNumber(summary.totalHalls)}</strong></div>
        <div className="flex justify-between gap-3 rounded-lg bg-black px-4 py-3"><span className="text-sm text-zinc-500">Cancelled</span><strong className="text-white">{formatNumber(summary.cancelledBookings)}</strong></div>
      </div>
    </article>
  )
}

export default ContentStatus
