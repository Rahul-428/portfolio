import React from 'react'
import { Link } from 'react-router-dom'
import { useContentStore } from '../context/ContentContext.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import usePageMeta from '../hooks/usePageMeta.js'

export default function Home() {
  const { content } = useContentStore()
  const { home, categories, projects, site } = content

  usePageMeta(
    null, // home page uses the base title from index.html
    'Rahul Mathur — Full-stack and mobile app developer based in Bhilwara, Rajasthan. Building enterprise web apps, HR systems, and cross-platform mobile apps with React, Node.js, PHP, and React Native.'
  )

  const featuredProjects = projects.filter((p) => p.featured).slice(0, 4)

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-ink/10">
        <div className="container-page grid gap-10 py-16 md:grid-cols-2 md:py-24">
          <div className="flex flex-col justify-center">
            <p className="eyebrow text-brass">{home.heroEyebrow}</p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.1] text-ink md:text-5xl">
              {home.heroTitle}
            </h1>
            <p className="mt-5 max-w-md font-body text-base text-ink/60">{home.heroSubtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/projects"
                className="rounded-full bg-ink px-6 py-3 font-body text-sm font-medium text-paper transition-colors hover:bg-ink/80"
              >
                View Projects
              </Link>
              <a
                href={`mailto:${site.email}`}
                className="rounded-full border border-ink/20 px-6 py-3 font-body text-sm font-medium text-ink transition-colors hover:border-ink"
              >
                {home.ctaButtonLabel}
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl">
            <img
              src={home.heroImage}
              alt="Hero visual"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-ink/10 bg-white">
        <div className="container-page grid grid-cols-1 gap-8 py-12 sm:grid-cols-3">
          {home.stats.map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <p className="font-display text-4xl font-semibold text-brass">{stat.value}</p>
              <p className="mt-1 font-body text-sm text-ink/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="border-b border-ink/10">
        <div className="container-page grid gap-10 py-16 md:grid-cols-[1fr_2fr] md:py-24">
          <p className="eyebrow text-ink/50">{home.aboutHeading}</p>
          <div>
            <p className="max-w-2xl font-body text-lg leading-relaxed text-ink/80">{home.aboutText}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {home.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-ink/15 px-3 py-1 font-mono text-xs text-ink/70"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="border-b border-ink/10 bg-white">
        <div className="container-page py-16 md:py-24">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="eyebrow text-brass">What I work on</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-ink">Project Categories</h2>
            </div>
            <Link to="/projects" className="hidden font-body text-sm font-medium text-ink/70 hover:text-ink md:block">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/projects/${cat.slug}`}
                className="group rounded-xl border border-ink/10 p-5 transition-colors hover:border-brass"
              >
                <p className="font-display text-lg font-semibold text-ink">{cat.name}</p>
                <p className="mt-1 font-body text-xs text-ink/50">
                  {projects.filter((p) => p.categoryId === cat.id).length} projects
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured projects */}
      {featuredProjects.length > 0 && (
        <section className="border-b border-ink/10">
          <div className="container-page py-16 md:py-24">
            <p className="eyebrow text-brass">Selected work</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink">Featured Projects</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProjects.map((project) => {
                const cat = categories.find((c) => c.id === project.categoryId)
                return (
                  <ProjectCard key={project.id} project={project} categorySlug={cat?.slug} />
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-ink text-paper">
        <div className="container-page flex flex-col items-center gap-6 py-20 text-center">
          <h2 className="max-w-xl font-display text-3xl font-semibold md:text-4xl">{home.ctaHeading}</h2>
          <a
            href={`mailto:${site.email}`}
            className="rounded-full bg-brass px-8 py-3 font-body text-sm font-semibold text-ink transition-transform hover:scale-105"
          >
            {home.ctaButtonLabel}
          </a>
        </div>
      </section>
    </div>
  )
}
