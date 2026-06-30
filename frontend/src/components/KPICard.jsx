export default function KPICard({ title, value, subtitle, alert }) {
  return (
    <div className={`card ${alert ? 'border-red-500/50' : ''}`}>
      <p className="text-sm text-white/50">{title}</p>
      <p className={`mt-2 text-3xl font-bold ${alert ? 'text-red-400' : 'text-gold-400'}`}>{value}</p>
      {subtitle && <p className="mt-1 text-xs text-white/40">{subtitle}</p>}
    </div>
  )
}
