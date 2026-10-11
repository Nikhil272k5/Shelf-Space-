import React, { useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'

export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login, register } = useAuth()

  const [isRegister, setIsRegister] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Form states
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')

  const from = (location.state as { from?: { pathname: string } })?.from?.pathname || '/'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage('')

    if (!email || !password) {
      setErrorMessage('Please fill in all required fields.')
      return
    }

    if (isRegister && (!firstName || !lastName)) {
      setErrorMessage('Please provide both first and last name.')
      return
    }

    if (password.length < 8) {
      setErrorMessage('Password must be at least 8 characters long.')
      return
    }

    setIsLoading(true)

    try {
      if (isRegister) {
        await register({ firstName, lastName, email, password })
      } else {
        await login({ email, password })
      }
      navigate(from, { replace: true })
    } catch (err: unknown) {
      const e = err as { response?: { data?: { detail?: string } } }
      setErrorMessage(e.response?.data?.detail || 'Authentication failed. Please check your credentials.')
    } finally {
      setIsLoading(false)
    }
  }

  const fillDemo = (demoEmail: string, demoPass: string) => {
    setIsRegister(false)
    setEmail(demoEmail)
    setPassword(demoPass)
  }

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="grid grid-cols-1 md:grid-cols-12 rounded-xl bg-surface border border-border overflow-hidden shadow-2xl">
        {/* Left Side: Brand Hero */}
        <div
          className="md:col-span-5 p-8 flex flex-col justify-between bg-surface-raised border-b md:border-b-0 md:border-r border-border"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(15,15,17,0.9), rgba(15,15,17,0.95)), url(/backdrops/hero-dark.svg)`,
            backgroundSize: 'cover',
          }}
        >
          <div>
            <div className="flex items-center space-x-2.5 mb-6">
              <div className="w-8 h-8 rounded bg-accent flex items-center justify-center text-white font-bold font-serif text-base">
                SS
              </div>
              <span className="font-serif font-bold text-xl text-text-primary">
                ShelfSpace
              </span>
            </div>
            <h2 className="font-serif text-2xl font-bold text-text-primary mb-2">
              Your personal library, curated and accessible.
            </h2>
            <p className="text-xs text-text-muted leading-relaxed">
              Sign in to manage wishlists, track book deliveries, accumulate gift points, and follow your favourite writers.
            </p>
          </div>

          {/* Quick Demo Credentials */}
          <div className="pt-6 border-t border-border/60 space-y-2 text-xs">
            <span className="label-field text-text-muted block text-[10px]">Quick Demo Logins</span>
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => fillDemo('priya@example.com', 'Priya@123')}
                className="w-full text-left p-1.5 rounded bg-surface/60 hover:bg-surface border border-border/40 text-[11px] text-text-muted hover:text-text-primary transition-colors flex justify-between"
              >
                <span>Priya Sharma (Customer)</span>
                <span className="text-accent font-semibold">Load</span>
              </button>
              <button
                type="button"
                onClick={() => fillDemo('admin@shelfspace.in', 'Admin@123')}
                className="w-full text-left p-1.5 rounded bg-surface/60 hover:bg-surface border border-border/40 text-[11px] text-text-muted hover:text-text-primary transition-colors flex justify-between"
              >
                <span>Admin User</span>
                <span className="text-accent font-semibold">Load</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="md:col-span-7 p-8 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl font-bold text-text-primary">
              {isRegister ? 'Create an Account' : 'Welcome Back'}
            </h3>
            <button
              onClick={() => {
                setIsRegister(!isRegister)
                setErrorMessage('')
              }}
              className="text-xs text-accent hover:underline font-medium"
            >
              {isRegister ? 'Already have an account? Sign In' : "Don't have an account? Register"}
            </button>
          </div>

          {errorMessage && (
            <div className="p-3 rounded bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {isRegister && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="auth-first-name" className="label-field block text-text-muted mb-1">First Name</label>
                  <input
                    id="auth-first-name"
                    type="text"
                    required
                    value={firstName}
                    onChange={e => setFirstName(e.target.value)}
                    className="w-full bg-surface-raised border border-border rounded px-3 py-2 text-text-primary focus:border-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="auth-last-name" className="label-field block text-text-muted mb-1">Last Name</label>
                  <input
                    id="auth-last-name"
                    type="text"
                    required
                    value={lastName}
                    onChange={e => setLastName(e.target.value)}
                    className="w-full bg-surface-raised border border-border rounded px-3 py-2 text-text-primary focus:border-accent focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label htmlFor="auth-email" className="label-field block text-text-muted mb-1">Email Address</label>
              <input
                id="auth-email"
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-surface-raised border border-border rounded px-3 py-2 text-text-primary focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="auth-password" className="label-field block text-text-muted mb-1">Password</label>
              <input
                id="auth-password"
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-surface-raised border border-border rounded px-3 py-2 text-text-primary focus:border-accent focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 rounded bg-accent hover:bg-accent-hover text-white text-xs font-semibold flex items-center justify-center space-x-2 transition-colors disabled:opacity-50"
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
              ) : (
                <span>{isRegister ? 'Create Account' : 'Sign In'}</span>
              )}
            </button>
          </form>

          <div className="pt-2 text-center">
            <Link to="/catalogue" className="text-xs text-text-muted hover:text-text-primary transition-colors">
              ← Continue as Guest to Catalogue
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
