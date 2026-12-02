import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-center justify-center py-32 text-center">
      <p className="font-display text-6xl font-semibold text-ink">404</p>
      <p className="mt-3 font-body text-ink/60">This page doesn't exist.</p>
      <Link to="/" className="mt-6 rounded-full bg-ink px-6 py-3 font-body text-sm text-paper">
        Back home
      </Link>
    </div>
  )
}
