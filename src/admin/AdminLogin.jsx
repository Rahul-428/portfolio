import React, { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { getStoredPassword, isAdminLoggedIn, setAdminLoggedIn } from '../utils/storage.js'

const DEFAULT_PASSWORD = 'admin123'

export default function AdminLogin() {
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (isAdminLoggedIn()) return <Navigate to="/admin/dashboard" replace />

  function handleSubmit(e) {
    e.preventDefault()
    const stored = getStoredPassword(DEFAULT_PASSWORD)
    if (password === stored) {
      setAdminLoggedIn(true)
      navigate('/admin/dashboard')
    } else {
      setError('Incorrect password. Please try again.')
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-4">
      <div className="w-full max-w-sm rounded-2xl bg-paper p-8">
        <p className="eyebrow text-brass">Admin</p>
        <h1 className="mt-2 font-display text-2xl font-semibold text-ink">Sign in</h1>
        <p className="mt-2 font-body text-sm text-ink/50">
          Enter the admin password to manage site content.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="password" className="font-body text-sm font-medium text-ink">
              Password
            </label>
            <input
              id="password"
              type="password"
              autoFocus
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-ink/20 px-3 py-2 font-body text-sm outline-none focus:border-brass"
              placeholder="••••••••"
            />
          </div>
          {error && <p className="font-body text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            className="w-full rounded-full bg-ink px-6 py-2.5 font-body text-sm font-medium text-paper hover:bg-ink/80"
          >
            Sign in
          </button>
        </form>

        <p className="mt-6 font-body text-xs text-ink/40">
          Default password: <code className="font-mono">admin123</code> — change it under
          Settings after logging in.
        </p>
      </div>
    </div>
  )
}
