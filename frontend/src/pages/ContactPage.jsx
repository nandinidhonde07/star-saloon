export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="font-display text-4xl font-bold">Contact Us</h1>
      <p className="mt-4 text-white/60">Visit us or reach out — we'd love to hear from you.</p>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <div className="card space-y-6">
          <div>
            <h3 className="font-semibold text-gold-400">Address</h3>
            <p className="mt-2 text-white/70">123 Main Street, City Center</p>
          </div>
          <div>
            <h3 className="font-semibold text-gold-400">Phone</h3>
            <p className="mt-2 text-white/70">+91 98765 43210</p>
          </div>
          <div>
            <h3 className="font-semibold text-gold-400">Hours</h3>
            <p className="mt-2 text-white/70">Mon – Sat: 9:00 AM – 9:00 PM</p>
            <p className="text-white/70">Sunday: 10:00 AM – 6:00 PM</p>
          </div>
        </div>

        <form className="card space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="label">Name</label>
            <input className="input-field" placeholder="Your name" />
          </div>
          <div>
            <label className="label">Email</label>
            <input type="email" className="input-field" placeholder="you@email.com" />
          </div>
          <div>
            <label className="label">Message</label>
            <textarea className="input-field min-h-[120px]" placeholder="How can we help?" />
          </div>
          <button type="submit" className="btn-primary w-full">
            Send Message
          </button>
        </form>
      </div>
    </div>
  )
}
