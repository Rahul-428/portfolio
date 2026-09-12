import React, { useState, useEffect, useCallback, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useContentStore } from '../context/ContentContext.jsx'
import usePageMeta from '../hooks/usePageMeta.js'

/* ─── tiny ProjectCard inline (no import needed, keeps Home self-contained) ── */
function FeaturedCard({ project, categorySlug }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white h-full">
      <Link to={`/projects/${categorySlug}/${project.slug}`} className="block overflow-hidden">
        <div className="aspect-[16/11] overflow-hidden">
          <img
            src={project.coverImage}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        {project.client && <p className="eyebrow text-clay">{project.client}</p>}
        <Link to={`/projects/${categorySlug}/${project.slug}`}>
          <h3 className="mt-2 font-display text-base font-semibold text-ink line-clamp-2 hover:text-ink/70 transition-colors leading-snug">
            {project.title}
          </h3>
        </Link>
        <p className="mt-2 line-clamp-2 font-body text-xs text-ink/55 flex-1 leading-relaxed">
          {project.shortDescription}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            to={`/projects/${categorySlug}/${project.slug}`}
            className="rounded-full border border-ink/20 px-3 py-1.5 font-body text-xs font-medium text-ink hover:border-ink transition-colors"
          >
            View Case Study →
          </Link>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="rounded-full bg-ink px-3 py-1.5 font-body text-xs font-medium text-paper hover:bg-ink/80 transition-colors"
            >
              View Live →
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

/* ─── Infinite Autoplay Carousel ────────────────────────────────────────── */
const VISIBLE = 4        // cards shown at once
const AUTOPLAY_MS = 3500 // ms between auto-advances

function FeaturedCarousel({ projects, categories }) {
  const total = projects.length
  // We clone the array: [...projects, ...projects] for infinite feel
  const [idx, setIdx] = useState(0)        // left-most real index (0-based)
  const [anim, setAnim] = useState(true)   // CSS transition on/off
  const [animKey, setAnimKey] = useState(0) // force re-render for direction
  const [slideDir, setSlideDir] = useState('next')
  const timerRef = useRef(null)
  const isAnimating = useRef(false)

  const go = useCallback((direction) => {
    if (isAnimating.current) return
    isAnimating.current = true
    setSlideDir(direction)
    setAnimKey((k) => k + 1)
    setIdx((prev) => {
      if (direction === 'next') return (prev + 1) % total
      return (prev - 1 + total) % total
    })
    setTimeout(() => { isAnimating.current = false }, 420)
  }, [total])

  const goNext = useCallback(() => go('next'), [go])
  const goPrev = useCallback(() => go('prev'), [go])

  // Autoplay
  useEffect(() => {
    timerRef.current = setInterval(goNext, AUTOPLAY_MS)
    return () => clearInterval(timerRef.current)
  }, [goNext])

  const resetTimer = useCallback(() => {
    clearInterval(timerRef.current)
    timerRef.current = setInterval(goNext, AUTOPLAY_MS)
  }, [goNext])

  const handlePrev = () => { goPrev(); resetTimer() }
  const handleNext = () => { goNext(); resetTimer() }
  const handleDot  = (i) => {
    if (isAnimating.current) return
    isAnimating.current = true
    setSlideDir(i > idx ? 'next' : 'prev')
    setAnimKey((k) => k + 1)
    setIdx(i)
    setTimeout(() => { isAnimating.current = false }, 420)
    resetTimer()
  }

  // Build the visible window — infinite loop by cycling
  const getCard = (offset) => {
    const realIdx = ((idx + offset) % total + total) % total
    return projects[realIdx]
  }

  // On mobile show 1, sm: 2, lg: 4
  const cards = Array.from({ length: VISIBLE }, (_, i) => getCard(i))

  return (
    <div className="relative">
      {/* Cards */}
      <div className="overflow-hidden">
        <div
          key={animKey}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          style={{
            animation: `carousel-slide-${slideDir} 0.4s cubic-bezier(0.4,0,0.2,1) both`,
          }}
        >
          {cards.map((project, i) => {
            const cat = categories.find((c) => c.id === project.categoryId)
            return (
              <FeaturedCard key={`${project.id}-${idx}-${i}`} project={project} categorySlug={cat?.slug} />
            )
          })}
        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={handlePrev}
        aria-label="Previous projects"
        className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white border border-ink/15 shadow-md text-ink text-xl hover:bg-brass hover:border-brass hover:text-ink transition-colors"
      >‹</button>
      <button
        onClick={handleNext}
        aria-label="Next projects"
        className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white border border-ink/15 shadow-md text-ink text-xl hover:bg-brass hover:border-brass hover:text-ink transition-colors"
      >›</button>

      {/* Dot indicators */}
      <div className="mt-6 flex items-center justify-center gap-2">
        {projects.map((_, i) => (
          <button
            key={i}
            onClick={() => handleDot(i)}
            aria-label={`Go to project ${i + 1}`}
            className={`rounded-full transition-all duration-300 ${
              i === idx ? 'w-6 h-2.5 bg-brass' : 'w-2 h-2 bg-ink/20 hover:bg-ink/40'
            }`}
          />
        ))}
      </div>

      {/* Keyframe styles */}
      <style>{`
        @keyframes carousel-slide-next {
          from { opacity: 0; transform: translateX(40px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes carousel-slide-prev {
          from { opacity: 0; transform: translateX(-40px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  )
}

/* ─── Home Page ─────────────────────────────────────────────────────────── */
export default function Home() {
  const { content } = useContentStore()
  const { home, categories, projects, site } = content

  usePageMeta(
    null,
    'Rahul Mathur — Full-stack and mobile app developer based in Bhilwara, Rajasthan. Building enterprise web apps, HR systems, and cross-platform mobile apps with React, Node.js, PHP, and React Native.'
  )

  const featuredProjects = projects.filter((p) => p.featured)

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
            <img src={home.heroImage} alt="Hero visual" className="h-full w-full object-cover" />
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
                <span key={skill} className="rounded-full border border-ink/15 px-3 py-1 font-mono text-xs text-ink/70">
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

      {/* Featured Projects — Infinite Autoplay Carousel */}
      {featuredProjects.length > 0 && (
        <section className="border-b border-ink/10">
          <div className="container-page py-16 md:py-24">
            <div className="mb-10 flex items-end justify-between">
              <div>
                <p className="eyebrow text-brass">Selected work</p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-ink">Featured Projects</h2>
              </div>
              <Link to="/projects" className="hidden font-body text-sm font-medium text-ink/70 hover:text-ink md:block">
                View all →
              </Link>
            </div>
            <div className="px-5">
              <FeaturedCarousel projects={featuredProjects} categories={categories} />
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
