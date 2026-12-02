import React from 'react'
import { Link } from 'react-router-dom'

export default function CategoryCard({ category, projectCount }) {
  return (
    <Link
      to={`/projects/${category.slug}`}
      className="group relative block overflow-hidden rounded-2xl border border-ink/10 bg-white"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={category.coverImage}
          alt={category.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <p className="eyebrow text-brass">{projectCount} {projectCount === 1 ? 'project' : 'projects'}</p>
        <h3 className="mt-2 font-display text-2xl font-semibold text-ink">{category.name}</h3>
        <p className="mt-2 line-clamp-2 font-body text-sm text-ink/60">{category.description}</p>
        <span className="mt-4 inline-flex items-center gap-1 font-body text-sm font-medium text-ink transition-transform group-hover:translate-x-1">
          View category →
        </span>
      </div>
    </Link>
  )
}
