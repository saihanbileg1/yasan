import { formatNumber } from '../utils/dashboardFormatters'

function HallOccupancy({ halls }) {
  return (
    <article className="rounded-lg border border-zinc-800 bg-zinc-950 p-5 shadow-xl shadow-black/30" id="halls">
      <div>
        <p className="mb-1.5 text-xs font-black uppercase tracking-widest text-red-500">Seat usage</p>
        <h2 className="text-xl font-black text-white">Hall occupancy</h2>
      </div>
      <div className="mt-5 grid gap-3">
        {halls.length === 0 ? (
          <div className="rounded-lg bg-black p-5 text-center text-sm text-zinc-400">No hall data yet.</div>
        ) : (
          halls.map((hall) => {
            const booked = Number(hall.booked_seats || 0)
            const total = Number(hall.seat_count || 0)
            const percent = total > 0 ? Math.min(Math.round((booked / total) * 100), 100) : 0
            return (
              <div className="grid gap-3 rounded-lg bg-black px-4 py-3 sm:grid-cols-[minmax(130px,0.65fr)_minmax(120px,1fr)_48px] sm:items-center" key={hall.id || hall.hall_name}>
                <div>
                  <strong className="block text-white">{hall.hall_name}</strong>
                  <small className="block text-sm text-zinc-500">{formatNumber(booked)} / {formatNumber(total)} seats</small>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-zinc-800" aria-label={`${hall.hall_name} occupancy ${percent}%`}>
                  <span className="block h-full rounded-full bg-gradient-to-r from-red-700 to-red-400" style={{ width: `${percent}%` }}></span>
                </div>
                <em className="font-black not-italic text-red-400">{percent}%</em>
              </div>
            )
          })
        )}
      </div>
    </article>
  )
}

export default HallOccupancy
