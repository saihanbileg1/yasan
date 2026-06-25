function DashboardNotice({ message }) {
  if (!message) return null

  return (
    <section className="rounded-lg border border-red-800/70 bg-red-950/40 px-4 py-3 text-sm font-medium text-red-100" role="status">
      {message}. The dashboard stays usable with empty data while the backend is offline.
    </section>
  )
}

export default DashboardNotice
