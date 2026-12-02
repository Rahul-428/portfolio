import React from 'react'
import { Link } from 'react-router-dom'
import { useContentStore } from '../context/ContentContext.jsx'

export default function AdminDashboard() {
  const { content } = useContentStore()

  const stats = [
    { label: 'Categories', value: content.categories.length, to: '/admin/categories' },
    { label: 'Projects', value: content.projects.length, to: '/admin/projects' },
    {
      label: 'Featured Projects',
      value: content.projects.filter((p) => p.featured).length,
      to: '/admin/projects',
    },
  ]

  return (
    <div>
      <p className="eyebrow text-brass">Overview</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-ink">Dashboard</h1>
      <p className="mt-2 font-body text-sm text-ink/60">
        Manage every piece of content on your site from here. Changes save instantly and go
        live the moment you refresh the site.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            to={stat.to}
            className="rounded-xl border border-ink/10 bg-white p-6 hover:border-brass"
          >
            <p className="font-display text-3xl font-semibold text-ink">{stat.value}</p>
            <p className="mt-1 font-body text-sm text-ink/60">{stat.label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <Link
          to="/admin/home"
          className="rounded-xl border border-ink/10 bg-white p-6 hover:border-brass"
        >
          <p className="font-display text-lg font-semibold text-ink">Edit Home Page</p>
          <p className="mt-1 font-body text-sm text-ink/60">
            Hero text, about section, stats, and skills.
          </p>
        </Link>
        <Link
          to="/admin/projects"
          className="rounded-xl border border-ink/10 bg-white p-6 hover:border-brass"
        >
          <p className="font-display text-lg font-semibold text-ink">Add a Project</p>
          <p className="mt-1 font-body text-sm text-ink/60">
            Create, edit, or remove portfolio projects.
          </p>
        </Link>
      </div>
    </div>
  )
}
