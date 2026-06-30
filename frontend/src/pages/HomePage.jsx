import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-charcoal-900 via-charcoal-800 to-charcoal-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gold-500/10 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 md:py-32">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold-400">
              AI Powered Smart Salon
            </p>
            <h1 className="font-display text-5xl font-bold leading-tight md:text-6xl">
              Where Style Meets <span className="text-gold-400">Intelligence</span>
            </h1>
            <p className="mt-6 text-lg text-white/70">
              Premium grooming with smart booking, expert barbers, and seamless service — powered by Star Saloon's
              AI management platform.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/book" className="btn-primary">
                Book Appointment
              </Link>
              <Link to="/services" className="btn-secondary">
                View Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20">
        <h2 className="text-center font-display text-3xl font-bold">Why Star Saloon?</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { title: 'Expert Barbers', desc: 'Skilled professionals with years of experience in classic and modern styles.' },
            { title: 'Smart Booking', desc: 'Choose your barber, service, and time slot — confirmation in seconds.' },
            { title: 'AI Management', desc: 'Voice billing, CCTV monitoring, and fraud detection keep operations seamless.' },
          ].map((item) => (
            <div key={item.title} className="card text-center">
              <h3 className="text-lg font-semibold text-gold-400">{item.title}</h3>
              <p className="mt-3 text-sm text-white/60">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
