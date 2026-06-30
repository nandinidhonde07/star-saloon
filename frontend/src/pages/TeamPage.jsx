import { useQuery } from '@tanstack/react-query'
import { barbersApi } from '../api/client'

export default function TeamPage() {
  const { data: barbers = [], isLoading } = useQuery({
    queryKey: ['barbers'],
    queryFn: () => barbersApi.list().then((r) => r.data),
  })

  return (
    <div className="mx-auto max-w-7xl px-4 py-16">
      <h1 className="font-display text-4xl font-bold">Meet Our Barbers</h1>
      <p className="mt-4 text-white/60">Skilled professionals ready to craft your perfect look.</p>

      {isLoading ? (
        <p className="mt-12 text-white/50">Loading team...</p>
      ) : (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {barbers.map((barber) => (
            <div key={barber.id} className="card text-center">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gold-500/20 text-3xl">
                ✂️
              </div>
              <h3 className="mt-4 text-lg font-semibold">{barber.name}</h3>
              <p className="text-sm text-gold-400">{barber.specialization}</p>
              <p className="mt-2 text-xs text-white/50">{barber.experience} years experience</p>
              <div className="mt-3 flex items-center justify-center gap-1">
                <span className="text-gold-400">★</span>
                <span className="text-sm">{barber.rating || '5.0'}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
