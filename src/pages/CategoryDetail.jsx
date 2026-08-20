import React from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { useContentStore } from '../context/ContentContext.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import usePageMeta from '../hooks/usePageMeta.js'

export default function CategoryDetail() {
  const { categorySlug } = useParams()
  const { content } = useContentStore()
  const category = content.categories.find((c) => c.slug === categorySlug)

  usePageMeta(
    category ? category.name : 'Projects',
    category ? `${category.name} projects by Rahul Mathur. ${category.description || ''}` : ''
  )

  if (!category) return <Navigate to="/projects" replace />

  const projects = content.projects.filter((p) => p.categoryId === category.id)

  return (
    <div>
      <div className="border-b border-ink/10 bg-white">
        <div className="container-page py-14 md:py-20">
          <Link to="/projects" className="font-body text-sm text-ink/50 hover:text-ink">
            ← All categories
          </Link>
          <h1 className="mt-4 font-display text-4xl font-semibold text-ink">{category.name}</h1>
          <p className="mt-3 max-w-lg font-body text-ink/60">{category.description}</p>
        </div>
      </div>

      <div className="container-page py-16 md:py-24">
        {projects.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} categorySlug={category.slug} />
            ))}
          </div>
        ) : (
          <p className="font-body text-ink/50">No projects in this category yet.</p>
        )}
      </div>
    </div>
  )
}
