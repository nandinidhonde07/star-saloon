import { useQuery } from '@tanstack/react-query'
import { servicesApi } from '../api/client'

export default function ServicesPage() {
  const { data: services = [], isLoading } = useQuery({
    queryKey: ['services'],
    queryFn: () => servicesApi.list().then((r) => r.data),
  })

  return (
    <div className="mx-auto max-w-7xl px-4 py-16">
      <h1 className="font-display text-4xl font-bold">Our Services</h1>
      <p className="mt-4 text-white/60">Professional grooming services tailored to your style.</p>

      {isLoading ? (
        <p className="mt-12 text-white/50">Loading services...</p>
      ) : (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.id} className="card">
              <h3 className="text-xl font-semibold">{service.service_name}</h3>
              <div className="mt-4 flex items-end justify-between">
                <span className="text-2xl font-bold text-gold-400">₹{service.price}</span>
                <span className="text-sm text-white/50">{service.duration} min</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
