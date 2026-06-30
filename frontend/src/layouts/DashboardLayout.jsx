import { Link, NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const navItems = [
  { to: '/dashboard', label: 'Overview' },
  { to: '/dashboard/appointments', label: 'Appointments' },
  { to: '/dashboard/walk-ins', label: 'Walk-ins' },
  { to: '/dashboard/inventory', label: 'Inventory' },
]

export default function DashboardLayout() {
  const { user, logout } = useAuth()

  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-64 flex-shrink-0 border-r border-white/10 bg-charcoal-800 lg:block">
        <div className="p-6">
          <Link to="/" className="font-display text-xl font-bold text-gold-400">
            ★ STAR SALOON
          </Link>
          <p className="mt-1 text-xs uppercase tracking-wider text-white/40">Owner Panel</p>
        </div>
        <nav className="space-y-1 px-3">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/dashboard'}
              className={({ isActive }) =>
                `block rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                  isActive ? 'bg-gold-500/20 text-gold-400' : 'text-white/70 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="absolute bottom-0 w-64 border-t border-white/10 p-4">
          <p className="truncate text-sm font-medium">{user?.name}</p>
          <p className="text-xs capitalize text-white/40">{user?.role}</p>
          <button onClick={logout} className="mt-3 text-sm text-gold-400 hover:text-gold-300">
            Sign out
          </button>
        </div>
      </aside>
      <div className="flex-1 overflow-auto">
        <header className="border-b border-white/10 bg-charcoal-800 px-6 py-4 lg:hidden">
          <div className="flex items-center justify-between">
            <span className="font-display text-lg text-gold-400">★ Dashboard</span>
            <button onClick={logout} className="text-sm text-gold-400">
              Sign out
            </button>
          </div>
        </header>
        <div className="p-6">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
