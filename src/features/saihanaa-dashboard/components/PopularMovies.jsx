import { formatMoney, formatNumber } from '../utils/dashboardFormatters'

function PopularMovies({ movies }) {
  return (
    <article className="rounded-lg border border-zinc-800 bg-zinc-950 p-5 shadow-xl shadow-black/30" id="movies">
      <div>
        <p className="mb-1.5 text-xs font-black uppercase tracking-widest text-red-500">Top 5</p>
        <h2 className="text-xl font-black text-white">Popular movies</h2>
      </div>
      <div className="mt-5 grid gap-3">
        {movies.length === 0 ? (
          <div className="rounded-lg bg-black p-5 text-center text-sm text-zinc-400">No movie booking data yet.</div>
        ) : (
          movies.map((movie, index) => (
            <div className="grid grid-cols-[36px_minmax(0,1fr)_auto] items-center gap-3 rounded-lg bg-black px-4 py-3" key={movie.id || movie.title}>
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-red-600 text-sm font-black text-white">{index + 1}</span>
              <div>
                <strong className="block truncate text-white">{movie.title}</strong>
                <small className="block text-sm text-zinc-500">{formatNumber(movie.bookings)} bookings</small>
              </div>
              <em className="whitespace-nowrap text-sm font-black not-italic text-red-400">{formatMoney(movie.revenue)}</em>
            </div>
          ))
        )}
      </div>
    </article>
  )
}

export default PopularMovies
