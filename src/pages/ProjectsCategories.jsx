import React from 'react'
import { useContentStore } from '../context/ContentContext.jsx'
import CategoryCard from '../components/CategoryCard.jsx'
import usePageMeta from '../hooks/usePageMeta.js'

export default function ProjectsCategories() {
  const { content } = useContentStore()
  const { categories, projects } = content

  usePageMeta(
    'Projects',
    'Browse all projects by Rahul Mathur — web software, mobile apps, UX/UI design, and more.'
  )

  return (
    <div className="container-page py-16 md:py-24">
      <p className="eyebrow text-brass">Portfolio</p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-ink">Projects</h1>
      <p className="mt-3 max-w-lg font-body text-ink/60">
        Browse work by category — web software, mobile apps, web design, and UX/UI.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
            projectCount={projects.filter((p) => p.categoryId === category.id).length}
          />
        ))}
      </div>

      {categories.length === 0 && (
        <p className="mt-10 font-body text-ink/50">
          No categories yet. Add some from the admin panel.
        </p>
      )}
    </div>
  )
}
