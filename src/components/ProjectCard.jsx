import React from 'react'
import { Link } from 'react-router-dom'

export default function ProjectCard({ project, categorySlug }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white">
      <Link
        to={`/projects/${categorySlug}/${project.slug}`}
        className="block overflow-hidden"
      >
        <div className="aspect-[16/11] overflow-hidden">
          <img
            src={project.coverImage}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        {project.client && <p className="eyebrow text-clay">{project.client}</p>}
        <Link to={`/projects/${categorySlug}/${project.slug}`}>
          <h3 className="mt-2 font-display text-xl font-semibold text-ink hover:text-ink/70 transition-colors">
            {project.title}
          </h3>
        </Link>
        <p className="mt-2 line-clamp-2 font-body text-sm text-ink/60 flex-1">
          {project.shortDescription}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            to={`/projects/${categorySlug}/${project.slug}`}
            className="rounded-full border border-ink/20 px-4 py-1.5 font-body text-xs font-medium text-ink hover:border-ink transition-colors"
          >
            View Case Study →
          </Link>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="rounded-full bg-ink px-4 py-1.5 font-body text-xs font-medium text-paper hover:bg-ink/80 transition-colors"
            >
              View Live →
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
