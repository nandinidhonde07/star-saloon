export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="font-display text-4xl font-bold">About Star Saloon</h1>
      <p className="mt-6 text-lg leading-relaxed text-white/70">
        Star Saloon is a next-generation grooming destination that combines traditional barbering excellence with
        cutting-edge AI technology. Our cloud-based management platform helps us deliver faster service, zero revenue
        leakage, and an exceptional customer experience.
      </p>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="card">
          <h2 className="text-xl font-semibold text-gold-400">Our Mission</h2>
          <p className="mt-3 text-white/60">
            To redefine the salon experience through precision grooming and intelligent operations that benefit both
            customers and business owners.
          </p>
        </div>
        <div className="card">
          <h2 className="text-xl font-semibold text-gold-400">Our Vision</h2>
          <p className="mt-3 text-white/60">
            A cloud-based AI salon platform that eliminates revenue leakage, automates operations, and elevates every
            visit.
          </p>
        </div>
      </div>
    </div>
  )
}
