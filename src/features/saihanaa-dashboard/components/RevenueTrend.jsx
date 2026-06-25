import { formatMoney } from '../utils/dashboardFormatters'

function RevenueTrend({ revenueByDay, totalRevenue, revenueMax }) {
  return (
    <article className="rounded-lg border border-zinc-800 bg-zinc-950 p-5 shadow-xl shadow-black/30" id="revenue">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="mb-1.5 text-xs font-black uppercase tracking-widest text-red-500">Last 7 days</p>
          <h2 className="text-xl font-black text-white">Revenue trend</h2>
        </div>
        <strong className="text-lg font-black text-red-400">{formatMoney(totalRevenue)}</strong>
      </div>

      <div className="mt-6 grid h-64 grid-cols-7 items-end gap-3 overflow-x-auto" aria-label="Revenue by day">
        {revenueByDay.length === 0 ? (
          <div className="col-span-7 rounded-lg bg-black p-5 text-center text-sm text-zinc-400">No revenue data yet.</div>
        ) : (
          revenueByDay.map((item) => {
            const height = Math.max((Number(item.revenue || 0) / revenueMax) * 100, 8)
            return (
              <div className="grid h-full min-w-10 grid-rows-[1fr_auto] gap-2 text-center" key={item.day}>
                <div className="flex min-h-48 items-end overflow-hidden rounded-lg bg-black">
                  <span className="block w-full rounded-t-lg bg-gradient-to-t from-red-700 to-red-400" style={{ height: `${height}%` }}></span>
                </div>
                <small className="text-xs text-zinc-500">{new Date(item.day).toLocaleDateString('mn-MN', { month: 'short', day: 'numeric' })}</small>
              </div>
            )
          })
        )}
      </div>
    </article>
  )
}

export default RevenueTrend
