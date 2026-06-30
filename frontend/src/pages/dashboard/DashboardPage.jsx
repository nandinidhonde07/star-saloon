import { useQuery } from '@tanstack/react-query'
import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { dashboardApi } from '../api/client'
import KPICard from '../components/KPICard'

const PAYMENT_COLORS = ['#c8872a', '#dfa23d', '#e9bf6d', '#f2daa5']

function formatCurrency(value) {
  return `₹${Number(value).toLocaleString('en-IN')}`
}

export default function DashboardPage() {
  const { data: kpis } = useQuery({
    queryKey: ['dashboard-kpis'],
    queryFn: () => dashboardApi.kpis().then((r) => r.data),
  })

  const { data: revenue = [] } = useQuery({
    queryKey: ['dashboard-revenue'],
    queryFn: () => dashboardApi.revenue('weekly').then((r) => r.data),
  })

  const { data: payments } = useQuery({
    queryKey: ['dashboard-payments'],
    queryFn: () => dashboardApi.payments().then((r) => r.data),
  })

  const paymentData = payments
    ? [
        { name: 'Cash', value: payments.cash },
        { name: 'UPI', value: payments.upi },
        { name: 'Card', value: payments.card },
        { name: 'Online', value: payments.online },
      ].filter((p) => p.value > 0)
    : []

  return (
    <div>
      <h1 className="text-2xl font-bold">Owner Dashboard</h1>
      <p className="mt-1 text-sm text-white/50">Real-time business overview</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard title="Today's Revenue" value={formatCurrency(kpis?.today_revenue ?? 0)} />
        <KPICard title="Monthly Revenue" value={formatCurrency(kpis?.monthly_revenue ?? 0)} />
        <KPICard title="Today's Customers" value={kpis?.today_customers ?? 0} />
        <KPICard title="Appointments Today" value={kpis?.today_appointments ?? 0} />
        <KPICard title="Walk-ins Today" value={kpis?.today_walk_ins ?? 0} />
        <KPICard title="Active Services" value={kpis?.active_services ?? 0} />
        <KPICard title="Available Chairs" value={kpis?.available_chairs ?? 4} />
        <KPICard
          title="Inventory Alerts"
          value={kpis?.inventory_alerts ?? 0}
          alert={kpis?.inventory_alerts > 0}
        />
        <KPICard title="Fraud Alerts" value={kpis?.fraud_alerts ?? 0} alert={kpis?.fraud_alerts > 0} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="card">
          <h2 className="mb-4 font-semibold">Weekly Revenue</h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={revenue}>
              <XAxis dataKey="label" stroke="#ffffff40" fontSize={12} />
              <YAxis stroke="#ffffff40" fontSize={12} tickFormatter={(v) => `₹${v}`} />
              <Tooltip
                contentStyle={{ background: '#1a1a1a', border: '1px solid #ffffff20' }}
                formatter={(value) => [formatCurrency(value), 'Revenue']}
              />
              <Bar dataKey="revenue" fill="#c8872a" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h2 className="mb-4 font-semibold">Payment Analysis</h2>
          {paymentData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={paymentData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                  {paymentData.map((_, index) => (
                    <Cell key={index} fill={PAYMENT_COLORS[index % PAYMENT_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: '#1a1a1a', border: '1px solid #ffffff20' }}
                  formatter={(value) => formatCurrency(value)}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="py-20 text-center text-white/40">No payment data yet</p>
          )}
        </div>
      </div>
    </div>
  )
}
