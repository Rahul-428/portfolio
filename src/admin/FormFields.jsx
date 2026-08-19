import React from 'react'

export function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="font-body text-sm font-medium text-ink">{label}</span>
      <div className="mt-1">{children}</div>
      {hint && <span className="mt-1 block font-body text-xs text-ink/40">{hint}</span>}
    </label>
  )
}

export function TextInput(props) {
  return (
    <input
      {...props}
      className="w-full rounded-lg border border-ink/20 px-3 py-2 font-body text-sm outline-none focus:border-brass"
    />
  )
}

export function TextArea(props) {
  return (
    <textarea
      {...props}
      className="w-full rounded-lg border border-ink/20 px-3 py-2 font-body text-sm outline-none focus:border-brass"
    />
  )
}

export function Select(props) {
  return (
    <select
      {...props}
      className="w-full rounded-lg border border-ink/20 bg-white px-3 py-2 font-body text-sm outline-none focus:border-brass"
    />
  )
}

export function Button({ variant = 'primary', className = '', ...props }) {
  const base = 'rounded-full px-5 py-2.5 font-body text-sm font-medium transition-colors'
  const variants = {
    primary: 'bg-ink text-paper hover:bg-ink/80',
    secondary: 'border border-ink/20 text-ink hover:border-ink',
    danger: 'border border-red-300 text-red-600 hover:bg-red-50',
  }
  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />
}
