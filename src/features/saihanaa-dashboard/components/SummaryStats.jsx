import { formatMoney, formatNumber } from '../utils/dashboardFormatters'
import StatCard from './StatCard'

function SummaryStats({ summary, seatsBooked, seatsTotal }) {
  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Dashboard summary">
      <StatCard
        label="Total revenue"
        value={formatMoney(summary.totalRevenue)}
        helper="Confirmed bookings"
        tone="green"
      />
      <StatCard
        label="Today revenue"
        value={formatMoney(summary.todayRevenue)}
        helper="Today income"
        tone="blue"
      />
      <StatCard
        label="Bookings"
        value={formatNumber(summary.totalBookings)}
        helper={`${formatNumber(summary.activeBookings)} active`}
        tone="orange"
      />
      <StatCard
        label="Occupancy"
        value={`${summary.occupancyRate || 0}%`}
        helper={`${formatNumber(seatsBooked)} / ${formatNumber(seatsTotal)} seats`}
        tone="pink"
      />
    </section>
  )
}

export default SummaryStats
