import { useQuery } from '@tanstack/react-query'
import { appointmentsApi } from '../../api/client'

const statusColors = {
  pending: 'bg-yellow-500/20 text-yellow-400',
  confirmed: 'bg-blue-500/20 text-blue-400',
  completed: 'bg-green-500/20 text-green-400',
  cancelled: 'bg-red-500/20 text-red-400',
}

export default function AppointmentsPage() {
  const { data: appointments = [], isLoading } = useQuery({
    queryKey: ['appointments'],
    queryFn: () => appointmentsApi.list().then((r) => r.data),
  })

  return (
    <div>
      <h1 className="text-2xl font-bold">Appointments</h1>
      <p className="mt-1 text-sm text-white/50">Manage scheduled bookings</p>

      <div className="card mt-8 overflow-x-auto">
        {isLoading ? (
          <p className="text-white/50">Loading...</p>
        ) : appointments.length === 0 ? (
          <p className="py-8 text-center text-white/40">No appointments yet</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-white/50">
                <th className="pb-3 pr-4">ID</th>
                <th className="pb-3 pr-4">Customer</th>
                <th className="pb-3 pr-4">Barber</th>
                <th className="pb-3 pr-4">Date</th>
                <th className="pb-3 pr-4">Time</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((apt) => (
                <tr key={apt.id} className="border-b border-white/5">
                  <td className="py-3 pr-4">#{apt.id}</td>
                  <td className="py-3 pr-4">Customer #{apt.customer_id}</td>
                  <td className="py-3 pr-4">Barber #{apt.barber_id}</td>
                  <td className="py-3 pr-4">{apt.date}</td>
                  <td className="py-3 pr-4">{apt.time}</td>
                  <td className="py-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs capitalize ${statusColors[apt.status]}`}>
                      {apt.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
