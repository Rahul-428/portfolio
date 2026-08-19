import React from 'react'
import { Link } from 'react-router-dom'

export default function ProjectCard({ project, categorySlug }) {
  return (
    <Link
      to={`/projects/${categorySlug}/${project.slug}`}
      className="group block overflow-hidden rounded-2xl border border-ink/10 bg-white"
    >
      <div className="aspect-[16/11] overflow-hidden">
        <img
          src={project.coverImage}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        {project.client && <p className="eyebrow text-clay">{project.client}</p>}
        <h3 className="mt-2 font-display text-xl font-semibold text-ink">{project.title}</h3>
        <p className="mt-2 line-clamp-2 font-body text-sm text-ink/60">{project.shortDescription}</p>
      </div>
    </Link>
  )
}
