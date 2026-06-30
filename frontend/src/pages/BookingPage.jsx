import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { appointmentsApi, barbersApi, servicesApi } from '../api/client'

export default function BookingPage() {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    barber_id: '',
    service_id: '',
    date: '',
    time: '',
  })
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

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
    setError('')
    setSubmitting(true)
    try {
      await appointmentsApi.book({
        ...form,
        barber_id: Number(form.barber_id),
        service_id: Number(form.service_id),
      })
      setSuccess(true)
      setForm({ name: '', mobile: '', barber_id: '', service_id: '', date: '', time: '' })
    } catch (err) {
      setError(err.response?.data?.detail || 'Booking failed. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (success) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <div className="card">
          <div className="text-5xl">✓</div>
          <h2 className="mt-4 text-2xl font-bold text-gold-400">Appointment Booked!</h2>
          <p className="mt-3 text-white/60">
            Your appointment request has been submitted. We'll confirm shortly.
          </p>
          <button onClick={() => setSuccess(false)} className="btn-primary mt-6">
            Book Another
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-16">
      <h1 className="font-display text-4xl font-bold">Book Appointment</h1>
      <p className="mt-4 text-white/60">Select your service, barber, and preferred time.</p>

      <form onSubmit={handleSubmit} className="card mt-10 space-y-4">
        <div>
          <label className="label">Your Name</label>
          <input
            className="input-field"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>
        <div>
          <label className="label">Mobile Number</label>
          <input
            className="input-field"
            required
            pattern="[0-9]{10}"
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
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.service_name} — ₹{s.price}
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
            <option value="">Select a barber</option>
            {barbers.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name} — {b.specialization}
              </option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Date</label>
            <input
              type="date"
              className="input-field"
              required
              min={new Date().toISOString().split('T')[0]}
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </div>
          <div>
            <label className="label">Time</label>
            <input
              type="time"
              className="input-field"
              required
              value={form.time}
              onChange={(e) => setForm({ ...form, time: e.target.value })}
            />
          </div>
        </div>
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button type="submit" disabled={submitting} className="btn-primary w-full">
          {submitting ? 'Booking...' : 'Confirm Booking'}
        </button>
      </form>
    </div>
  )
}
