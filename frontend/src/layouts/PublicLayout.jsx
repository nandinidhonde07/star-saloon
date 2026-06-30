import { Link, NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const publicLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/team', label: 'Barber Team' },
  { to: '/book', label: 'Book Appointment' },
  { to: '/contact', label: 'Contact' },
]

export default function PublicLayout() {
  const { isAuthenticated } = useAuth()

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-charcoal-900/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <Link to="/" className="font-display text-2xl font-bold text-gold-400">
            ★ STAR SALOON
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            {publicLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition ${isActive ? 'text-gold-400' : 'text-white/70 hover:text-white'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <Link to={isAuthenticated ? '/dashboard' : '/login'} className="btn-primary text-sm">
            {isAuthenticated ? 'Dashboard' : 'Login'}
          </Link>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="border-t border-white/10 bg-charcoal-800 py-10">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm text-white/50">
          <p className="font-display text-lg text-gold-400">★ STAR SALOON</p>
          <p className="mt-2">AI Powered Smart Salon Management</p>
          <p className="mt-4">&copy; {new Date().getFullYear()} Star Saloon. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
