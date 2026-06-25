function DashboardLayout({ children }) {
  return (
    <main className="min-h-svh bg-zinc-950 text-zinc-100 lg:grid lg:grid-cols-[280px_minmax(0,1fr)]">
      <aside className="border-b border-red-950/60 bg-black px-5 py-6 lg:border-b-0 lg:border-r" aria-label="Admin navigation">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-lg bg-red-600 text-sm font-black text-white shadow-lg shadow-red-950/50">
            CB
          </span>
          <div>
            <strong className="block text-sm font-bold text-white">Cinema Booking</strong>
            <small className="mt-0.5 block text-xs text-zinc-500">Admin panel</small>
          </div>
        </div>

        <nav className="mt-8 grid grid-cols-[repeat(5,132px)] gap-2 overflow-x-auto lg:grid-cols-1 lg:overflow-visible">
          <a className="rounded-lg bg-red-600 px-3 py-2.5 text-sm font-semibold text-white" href="#dashboard">Dashboard</a>
          <a className="rounded-lg px-3 py-2.5 text-sm font-semibold text-zinc-400 hover:bg-zinc-900 hover:text-white" href="#revenue">Revenue</a>
          <a className="rounded-lg px-3 py-2.5 text-sm font-semibold text-zinc-400 hover:bg-zinc-900 hover:text-white" href="#movies">Movies</a>
          <a className="rounded-lg px-3 py-2.5 text-sm font-semibold text-zinc-400 hover:bg-zinc-900 hover:text-white" href="#halls">Halls</a>
          <a className="rounded-lg px-3 py-2.5 text-sm font-semibold text-zinc-400 hover:bg-zinc-900 hover:text-white" href="#bookings">Bookings</a>
        </nav>
      </aside>

      <section className="grid min-w-0 gap-5 px-4 py-6 sm:px-6 lg:px-8" id="dashboard">
        {children}
      </section>
    </main>
  )
}

export default DashboardLayout
