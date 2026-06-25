function DashboardHeader({ status }) {
  const statusText = {
    loading: 'Loading API',
    success: 'Live API',
    error: 'Offline mode',
  }

  const dotClass = {
    loading: 'bg-amber-400',
    success: 'bg-red-500',
    error: 'bg-zinc-500',
  }

  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="mb-2 text-xs font-black uppercase tracking-widest text-red-500">Saihanaa responsibility</p>
        <h1 className="text-3xl font-black tracking-normal text-white sm:text-5xl">Admin dashboard</h1>
      </div>
      <div className="inline-flex w-fit items-center gap-2 rounded-full border border-red-950/70 bg-zinc-950 px-3 py-2 text-sm font-bold text-zinc-200 shadow-lg shadow-black/30">
        <span className={`h-2 w-2 rounded-full ${dotClass[status] || dotClass.loading}`} aria-hidden="true"></span>
        {statusText[status] || statusText.loading}
      </div>
    </header>
  )
}

export default DashboardHeader
