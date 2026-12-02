import React, { useState, useEffect, useCallback, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useContentStore } from '../context/ContentContext.jsx'
import usePageMeta from '../hooks/usePageMeta.js'

/* ─── FeaturedCard ──────────────────────────────────────────────────────── */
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

/* ─── Smooth Infinite Carousel ───────────────────────────────────────────
   Strategy: build a track of [clone-last-N, ...real, clone-first-N].
   Translate the track to show the current window. When we land on a
   clone, instantly (no transition) jump to the matching real position.
   This gives a perfectly seamless loop with zero visual pop.
   Responsive: 1 card on mobile (<640px), 2 on tablet, 4 on desktop.
──────────────────────────────────────────────────────────────────────── */
const AUTOPLAY_MS = 3200
const TRANSITION = 'transform 0.55s cubic-bezier(0.4, 0, 0.2, 1)'

function FeaturedCarousel({ projects, categories }) {
  const total = projects.length

  // How many cards visible — read from a ref updated on resize
  const visibleRef = useRef(4)
  const [visible, setVisible] = useState(4)

  useEffect(() => {
    function update() {
      const w = window.innerWidth
      const v = w < 640 ? 1 : w < 1024 ? 2 : 4
      visibleRef.current = v
      setVisible(v)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  // Clone count = visible so the loop always looks full
  const cloneCount = visible

  // Build track: [clone of last N] + [real] + [clone of first N]
  const track = [
    ...projects.slice(total - cloneCount),
    ...projects,
    ...projects.slice(0, cloneCount),
  ]
  const trackLen = track.length

  // Current index into track (starts at cloneCount so real items are shown first)
  const [trackIdx, setTrackIdx] = useState(cloneCount)
  const [transEnabled, setTransEnabled] = useState(true)
  const timerRef = useRef(null)
  const pendingJump = useRef(false)

  // Dot index = real project index
  const dotIdx = ((trackIdx - cloneCount) % total + total) % total

  // translate: each card is (100/visible)% wide, track offset accordingly
  const pct = (trackIdx / trackLen) * 100

  // ── navigate ────────────────────────────────────────────────────────
  const advance = useCallback((dir) => {
    if (pendingJump.current) return
    setTransEnabled(true)
    setTrackIdx((prev) => prev + dir)
  }, [])

  const goNext = useCallback(() => advance(1),  [advance])
  const goPrev = useCallback(() => advance(-1), [advance])

  // ── after each slide — detect if we're on a clone, jump silently ────
  useEffect(() => {
    // After we've slid to a clone, wait for transition to finish then jump
    const firstReal = cloneCount
    const lastReal  = cloneCount + total - 1

    if (trackIdx < firstReal || trackIdx > lastReal) {
      pendingJump.current = true
      const t = setTimeout(() => {
        setTransEnabled(false)
        if (trackIdx < firstReal) {
          setTrackIdx(trackIdx + total)
        } else {
          setTrackIdx(trackIdx - total)
        }
        // Re-enable transition after one frame
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            pendingJump.current = false
            setTransEnabled(true)
          })
        })
      }, 560) // slightly after the 550ms transition
      return () => clearTimeout(t)
    }
  }, [trackIdx, cloneCount, total])

  // ── autoplay ────────────────────────────────────────────────────────
  const startTimer = useCallback(() => {
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      if (!pendingJump.current) advance(1)
    }, AUTOPLAY_MS)
  }, [advance])

  useEffect(() => {
    startTimer()
    return () => clearInterval(timerRef.current)
  }, [startTimer])

  const handlePrev = () => { goPrev(); startTimer() }
  const handleNext = () => { goNext(); startTimer() }
  const handleDot  = (realI) => {
    if (pendingJump.current) return
    setTransEnabled(true)
    setTrackIdx(cloneCount + realI)
    startTimer()
  }

  // Touch swipe
  const touchX = useRef(null)
  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX }
  const onTouchEnd   = (e) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > 40) dx < 0 ? handleNext() : handlePrev()
    touchX.current = null
  }

  // Card width as percentage of track
  const cardWidthPct = 100 / trackLen

  return (
    <div className="relative">
      {/* Track wrapper — clips overflow */}
      <div
        className="overflow-hidden rounded-2xl"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* Track — all cards in one flex row */}
        <div
          style={{
            display: 'flex',
            width: `${(trackLen / visible) * 100}%`,
            transform: `translateX(-${(trackIdx / trackLen) * 100}%)`,
            transition: transEnabled ? TRANSITION : 'none',
            willChange: 'transform',
          }}
        >
          {track.map((project, i) => {
            const cat = categories.find((c) => c.id === project.categoryId)
            return (
              <div
                key={`${project.id}-${i}`}
                style={{ width: `${cardWidthPct}%`, flexShrink: 0, padding: '0 10px' }}
              >
                <FeaturedCard project={project} categorySlug={cat?.slug} />
              </div>
            )
          })}
        </div>
      </div>

      {/* Prev / Next arrows */}
      <button
        onClick={handlePrev}
        aria-label="Previous projects"
        className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white border border-ink/15 shadow-md text-ink text-xl hover:bg-brass hover:border-brass hover:text-ink transition-all duration-200"
      >‹</button>
      <button
        onClick={handleNext}
        aria-label="Next projects"
        className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white border border-ink/15 shadow-md text-ink text-xl hover:bg-brass hover:border-brass hover:text-ink transition-all duration-200"
      >›</button>

      {/* Dot indicators */}
      <div className="mt-6 flex items-center justify-center gap-2">
        {projects.map((_, i) => (
          <button
            key={i}
            onClick={() => handleDot(i)}
            aria-label={`Go to project ${i + 1}`}
            className={`rounded-full transition-all duration-300 ${
              i === dotIdx
                ? 'w-6 h-2.5 bg-brass'
                : 'w-2 h-2 bg-ink/20 hover:bg-ink/40'
            }`}
          />
        ))}
      </div>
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

      {/* Featured Projects — Smooth Infinite Autoplay Carousel */}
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
            {/* px-5 so the arrow buttons (-left-4/-right-4) have room without clipping */}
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
