import React from 'react'
import { NavLink, useNavigate, Link } from 'react-router-dom'
import { setAdminLoggedIn } from '../utils/storage.js'

const links = [
  { to: '/admin/dashboard', label: 'Dashboard' },
  { to: '/admin/home', label: 'Home Page' },
  { to: '/admin/resume', label: 'Resume' },
  { to: '/admin/categories', label: 'Categories' },
  { to: '/admin/projects', label: 'Projects' },
  { to: '/admin/settings', label: 'Settings' },
]

export default function AdminLayout({ children }) {
  const navigate = useNavigate()

  function handleLogout() {
    setAdminLoggedIn(false)
    navigate('/admin/login')
  }

  return (
    <div className="flex min-h-screen bg-paper">
      <aside className="hidden w-60 shrink-0 border-r border-ink/10 bg-white p-6 md:block">
        <p className="font-display text-xl font-semibold text-ink">Admin Panel</p>
        <nav className="mt-8 flex flex-col gap-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 font-body text-sm font-medium transition-colors ${
                  isActive ? 'bg-ink text-paper' : 'text-ink/70 hover:bg-ink/5'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-10 flex flex-col gap-2 border-t border-ink/10 pt-6">
          <Link to="/" className="font-body text-sm text-ink/50 hover:text-ink">
            ← View site
          </Link>
          <button
            onClick={handleLogout}
            className="text-left font-body text-sm text-ink/50 hover:text-red-600"
          >
            Log out
          </button>
        </div>
      </aside>

      <div className="flex-1">
        {/* mobile top bar */}
        <div className="flex items-center justify-between border-b border-ink/10 bg-white px-4 py-3 md:hidden">
          <p className="font-display text-lg font-semibold text-ink">Admin Panel</p>
          <button onClick={handleLogout} className="font-body text-sm text-ink/60">
            Log out
          </button>
        </div>
        <div className="border-b border-ink/10 bg-white px-4 py-2 md:hidden">
          <nav className="flex gap-4 overflow-x-auto">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `shrink-0 whitespace-nowrap py-2 font-body text-sm font-medium ${
                    isActive ? 'text-brass' : 'text-ink/60'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <main className="p-6 md:p-10">{children}</main>
      </div>
    </div>
  )
}
