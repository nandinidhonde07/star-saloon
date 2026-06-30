import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { barbersApi, servicesApi, walkInsApi } from '../../api/client'

export default function WalkInsPage() {
  const queryClient = useQueryClient()
  const [form, setForm] = useState({ customer_name: '', mobile: '', service_id: '', barber_id: '' })
  const [submitting, setSubmitting] = useState(false)

  const { data: walkIns = [] } = useQuery({
    queryKey: ['walk-ins'],
    queryFn: () => walkInsApi.list().then((r) => r.data),
  })

  const { data: services = [] } = useQuery({
    queryKey: ['services'],
    queryFn: () => servicesApi.list().then((r) => r.data),
  })

  const { data: barbers = [] } = useQuery({
    queryKey: ['barbers'],
    queryFn: () => barbersApi.list().then((r) => r.data),
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await walkInsApi.create({
        ...form,
        service_id: Number(form.service_id),
        barber_id: Number(form.barber_id),
      })
      setForm({ customer_name: '', mobile: '', service_id: '', barber_id: '' })
      queryClient.invalidateQueries({ queryKey: ['walk-ins'] })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Walk-in Management</h1>
      <p className="mt-1 text-sm text-white/50">Register and track walk-in customers</p>

      <form onSubmit={handleSubmit} className="card mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label className="label">Customer Name</label>
          <input
            className="input-field"
            required
            value={form.customer_name}
            onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
          />
        </div>
        <div>
          <label className="label">Mobile</label>
          <input
            className="input-field"
            required
            value={form.mobile}
            onChange={(e) => setForm({ ...form, mobile: e.target.value })}
          />
        </div>
        <div>
          <label className="label">Service</label>
          <select
            className="input-field"
            required
            value={form.service_id}
            onChange={(e) => setForm({ ...form, service_id: e.target.value })}
          >
            <option value="">Select</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.service_name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">Barber</label>
          <select
            className="input-field"
            required
            value={form.barber_id}
            onChange={(e) => setForm({ ...form, barber_id: e.target.value })}
          >
            <option value="">Select</option>
            {barbers.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-end">
          <button type="submit" disabled={submitting} className="btn-primary w-full">
            {submitting ? 'Starting...' : 'Start Walk-in'}
          </button>
        </div>
      </form>

      <div className="card mt-6 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 text-white/50">
              <th className="pb-3 pr-4">Customer</th>
              <th className="pb-3 pr-4">Mobile</th>
              <th className="pb-3 pr-4">Barber</th>
              <th className="pb-3 pr-4">Entry Time</th>
              <th className="pb-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {walkIns.map((w) => (
              <tr key={w.id} className="border-b border-white/5">
                <td className="py-3 pr-4">{w.customer_name}</td>
                <td className="py-3 pr-4">{w.mobile}</td>
                <td className="py-3 pr-4">Barber #{w.barber_id}</td>
                <td className="py-3 pr-4">{new Date(w.entry_time).toLocaleString()}</td>
                <td className="py-3 capitalize">{w.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
