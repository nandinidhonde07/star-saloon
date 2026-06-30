import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [mobile, setMobile] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (isAuthenticated) return <Navigate to="/dashboard" replace />

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(mobile, password)
      navigate('/dashboard')
    } catch {
      setError('Invalid mobile or password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <div className="card w-full max-w-md">
        <h1 className="text-center font-display text-3xl font-bold text-gold-400">★ STAR SALOON</h1>
        <p className="mt-2 text-center text-sm text-white/50">Sign in to your account</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label className="label">Mobile Number</label>
            <input
              className="input-field"
              required
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="9999999999"
            />
          </div>
          <div>
            <label className="label">Password</label>
            <input
              type="password"
              className="input-field"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-white/40">
          Demo: mobile <span className="text-gold-400">9999999999</span> / password{' '}
          <span className="text-gold-400">owner123</span>
        </p>
      </div>
    </div>
  )
}
