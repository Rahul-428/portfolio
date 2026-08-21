import React, { useState, useEffect, useCallback, useRef } from 'react'

/*
  ProjectGallery
  ──────────────
  • Main view: shows 2 images side-by-side at a time with smooth slide transition
  • Thumbnail strip: 5 visible at once, scrolls to keep active thumb visible
  • Lightbox: fullscreen, zoom on click, keyboard ← → Esc, touch swipe, dot nav
*/
export default function ProjectGallery({ images, projectTitle }) {
  const [lightboxOpen, setLightboxOpen]   = useState(false)
  const [activeIdx, setActiveIdx]         = useState(0)   // index of left image in pair
  const [lbIdx, setLbIdx]                 = useState(0)   // index inside lightbox (single)
  const [zoomed, setZoomed]               = useState(false)
  const [slideDir, setSlideDir]           = useState('next')
  const [animKey, setAnimKey]             = useState(0)   // changing key re-triggers animation
  const [carouselStart, setCarouselStart] = useState(0)
  const touchStartX = useRef(null)
  const THUMBS_VISIBLE = 5
  const PAIR = 2   // images shown at once in the main view

  if (!images || images.length === 0) return null

  const totalPairs = Math.ceil(images.length / PAIR)
  // images in current pair (activeIdx is pair index × 2)
  const pairStart  = activeIdx * PAIR
  const pairImages = images.slice(pairStart, pairStart + PAIR)

  // ── pair navigation ────────────────────────────────────────
  const goToPair = useCallback((pairIdx, dir = 'next') => {
    const clamped = Math.max(0, Math.min(pairIdx, totalPairs - 1))
    if (clamped === activeIdx) return
    setSlideDir(dir)
    setAnimKey((k) => k + 1)
    setActiveIdx(clamped)
  }, [activeIdx, totalPairs])

  const goNextPair = useCallback(() => goToPair(activeIdx + 1, 'next'), [activeIdx, goToPair])
  const goPrevPair = useCallback(() => goToPair(activeIdx - 1, 'prev'), [activeIdx, goToPair])

  // ── lightbox open/close ────────────────────────────────────
  const openLightbox = (imgIdx) => {
    setLbIdx(imgIdx)
    setZoomed(false)
    setLightboxOpen(true)
  }
  const closeLightbox = useCallback(() => {
    setLightboxOpen(false)
    setZoomed(false)
  }, [])

  // ── lightbox prev/next (single image) ─────────────────────
  const lbNext = useCallback(() => {
    setLbIdx((i) => (i + 1) % images.length)
    setZoomed(false)
  }, [images.length])
  const lbPrev = useCallback(() => {
    setLbIdx((i) => (i - 1 + images.length) % images.length)
    setZoomed(false)
  }, [images.length])

  // ── keyboard ───────────────────────────────────────────────
  useEffect(() => {
    if (!lightboxOpen) return
    const h = (e) => {
      if (e.key === 'ArrowRight') lbNext()
      if (e.key === 'ArrowLeft')  lbPrev()
      if (e.key === 'Escape')     closeLightbox()
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [lightboxOpen, lbNext, lbPrev, closeLightbox])

  // ── body scroll lock ───────────────────────────────────────
  useEffect(() => {
    document.body.style.overflow = lightboxOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [lightboxOpen])

  // ── touch swipe (lightbox) ─────────────────────────────────
  const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX }
  const onTouchEnd   = (e) => {
    if (touchStartX.current === null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(dx) > 40) dx < 0 ? lbNext() : lbPrev()
    touchStartX.current = null
  }

  // ── thumbnail carousel ─────────────────────────────────────
  // active thumb = first image of active pair
  const thumbActive = pairStart
  const thumbsEnd   = Math.min(carouselStart + THUMBS_VISIBLE, images.length)
  const canScrollL  = carouselStart > 0
  const canScrollR  = thumbsEnd < images.length
  const scrollThumbs = (dir) =>
    setCarouselStart((s) =>
      dir === 'right'
        ? Math.min(s + 1, images.length - THUMBS_VISIBLE)
        : Math.max(s - 1, 0)
    )

  // keep pair's first thumb visible in strip
  useEffect(() => {
    if (pairStart < carouselStart)
      setCarouselStart(pairStart)
    else if (pairStart >= carouselStart + THUMBS_VISIBLE)
      setCarouselStart(pairStart - THUMBS_VISIBLE + 1)
  }, [pairStart])

  // ── slide animation class ──────────────────────────────────
  const slideInAnim = slideDir === 'next'
    ? 'animate-slide-in-right'
    : 'animate-slide-in-left'

  return (
    <>
      {/* ── Main 2-up view ─────────────────────────────── */}
      <div className="space-y-3">
        {/* pair display */}
        <div className="relative overflow-hidden rounded-2xl">
          <div
            key={animKey}
            className={`flex gap-3 ${slideInAnim}`}
          >
            {pairImages.map((img, i) => {
              const imgIdx = pairStart + i
              return (
                <button
                  key={imgIdx}
                  className="group relative flex-1 overflow-hidden rounded-xl bg-ink/5 cursor-zoom-in"
                  style={{ aspectRatio: '16/10' }}
                  onClick={() => openLightbox(imgIdx)}
                  aria-label={`Open screenshot ${imgIdx + 1} fullscreen`}
                >
                  <img
                    src={img}
                    alt={`${projectTitle} screenshot ${imgIdx + 1}`}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  {/* hover overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <span className="rounded-full bg-ink/65 px-3 py-1.5 font-body text-xs text-paper backdrop-blur-sm">
                      ⊕ Expand
                    </span>
                  </div>
                  {/* index badge */}
                  <span className="absolute bottom-2 right-2 rounded-full bg-ink/55 px-2 py-0.5 font-mono text-[10px] text-paper/80 backdrop-blur-sm">
                    {imgIdx + 1}/{images.length}
                  </span>
                </button>
              )
            })}
            {/* empty slot when odd number of images on last pair */}
            {pairImages.length === 1 && (
              <div className="flex-1 rounded-xl bg-ink/3" style={{ aspectRatio: '16/10' }} />
            )}
          </div>

          {/* prev / next arrows */}
          {totalPairs > 1 && (
            <>
              <button
                onClick={goPrevPair}
                disabled={activeIdx === 0}
                className="absolute left-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-ink/60 text-paper text-xl hover:bg-brass hover:text-ink transition-colors disabled:opacity-20 disabled:cursor-not-allowed backdrop-blur-sm"
                aria-label="Previous pair"
              >‹</button>
              <button
                onClick={goNextPair}
                disabled={activeIdx === totalPairs - 1}
                className="absolute right-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-ink/60 text-paper text-xl hover:bg-brass hover:text-ink transition-colors disabled:opacity-20 disabled:cursor-not-allowed backdrop-blur-sm"
                aria-label="Next pair"
              >›</button>
            </>
          )}
        </div>

        {/* pair counter */}
        {totalPairs > 1 && (
          <p className="text-center font-mono text-xs text-ink/40">
            {activeIdx + 1} of {totalPairs} · {images.length} screenshots
          </p>
        )}

        {/* thumbnail strip */}
        {images.length > 1 && (
          <div className="flex items-center gap-2">
            {canScrollL && (
              <button onClick={() => scrollThumbs('left')}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink/60 hover:border-brass hover:text-brass transition-colors text-lg">
                ‹
              </button>
            )}
            <div className="flex flex-1 gap-2 overflow-hidden">
              {images.slice(carouselStart, thumbsEnd).map((img, i) => {
                const realIdx  = carouselStart + i
                const pairIdx  = Math.floor(realIdx / PAIR)
                const isActive = pairIdx === activeIdx
                return (
                  <button
                    key={realIdx}
                    onClick={() => goToPair(pairIdx, pairIdx > activeIdx ? 'next' : 'prev')}
                    className={`relative flex-1 overflow-hidden rounded-lg border-2 transition-all duration-200 ${
                      isActive
                        ? 'border-brass shadow-md scale-[1.05]'
                        : 'border-transparent opacity-55 hover:opacity-85 hover:border-ink/20'
                    }`}
                    aria-label={`Go to screenshot ${realIdx + 1}`}
                  >
                    <div className="aspect-video">
                      <img src={img} alt={`Thumb ${realIdx + 1}`}
                        className="h-full w-full object-cover" loading="lazy" />
                    </div>
                  </button>
                )
              })}
            </div>
            {canScrollR && (
              <button onClick={() => scrollThumbs('right')}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink/60 hover:border-brass hover:text-brass transition-colors text-lg">
                ›
              </button>
            )}
          </div>
        )}
      </div>

      {/* ── Lightbox (single image, fullscreen) ───────── */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col"
          style={{ background: 'rgba(10,10,14,0.96)', backdropFilter: 'blur(14px)' }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {/* top bar */}
          <div className="flex shrink-0 items-center justify-between px-5 py-4">
            <span className="font-mono text-sm text-paper/50">
              {lbIdx + 1} / {images.length}
            </span>
            <span className="hidden font-body text-sm text-paper/60 sm:block">{projectTitle}</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setZoomed((z) => !z)}
                title={zoomed ? 'Zoom out' : 'Zoom in'}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-paper/20 text-paper/70 hover:border-brass hover:text-brass transition-colors"
              >{zoomed ? '⊖' : '⊕'}</button>
              <button
                onClick={closeLightbox}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-paper/20 text-paper/70 hover:border-paper hover:text-paper transition-colors text-lg"
                aria-label="Close"
              >×</button>
            </div>
          </div>

          {/* image */}
          <div
            className="relative flex flex-1 items-center justify-center overflow-hidden px-14"
            onClick={() => !zoomed && closeLightbox()}
          >
            {images.length > 1 && (
              <button
                onClick={(e) => { e.stopPropagation(); lbPrev() }}
                className="absolute left-3 flex h-11 w-11 items-center justify-center rounded-full bg-paper/10 text-paper text-2xl hover:bg-brass hover:text-ink transition-colors"
                aria-label="Previous"
              >‹</button>
            )}

            <div
              className="relative flex items-center justify-center"
              onClick={(e) => { e.stopPropagation(); setZoomed((z) => !z) }}
              style={{ cursor: zoomed ? 'zoom-out' : 'zoom-in' }}
            >
              <img
                key={lbIdx}
                src={images[lbIdx]}
                alt={`${projectTitle} screenshot ${lbIdx + 1}`}
                className="rounded-xl shadow-2xl"
                style={{
                  maxHeight: 'calc(100vh - 160px)',
                  maxWidth: '100%',
                  objectFit: 'contain',
                  transform: zoomed ? 'scale(1.9)' : 'scale(1)',
                  transition: 'transform 0.35s cubic-bezier(0.4,0,0.2,1)',
                  animation: 'lb-fadein 0.22s ease',
                }}
              />
            </div>

            {images.length > 1 && (
              <button
                onClick={(e) => { e.stopPropagation(); lbNext() }}
                className="absolute right-3 flex h-11 w-11 items-center justify-center rounded-full bg-paper/10 text-paper text-2xl hover:bg-brass hover:text-ink transition-colors"
                aria-label="Next"
              >›</button>
            )}
          </div>

          {/* dot indicators */}
          {images.length > 1 && (
            <div className="flex shrink-0 flex-wrap items-center justify-center gap-1.5 px-4 py-3">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setLbIdx(i); setZoomed(false) }}
                  className={`rounded-full transition-all duration-200 ${
                    i === lbIdx
                      ? 'h-2.5 w-6 bg-brass'
                      : 'h-2 w-2 bg-paper/30 hover:bg-paper/60'
                  }`}
                  aria-label={`Screenshot ${i + 1}`}
                />
              ))}
            </div>
          )}

          <p className="shrink-0 pb-3 text-center font-mono text-xs text-paper/25">
            ← → arrow keys · click image to zoom · Esc to close
          </p>
        </div>
      )}

      {/* slide animation styles */}
      <style>{`
        @keyframes slide-in-from-right {
          from { opacity: 0; transform: translateX(48px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes slide-in-from-left {
          from { opacity: 0; transform: translateX(-48px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes lb-fadein {
          from { opacity: 0; transform: scale(0.97); }
          to   { opacity: 1; transform: scale(1); }
        }
        .animate-slide-in-right {
          animation: slide-in-from-right 0.3s cubic-bezier(0.4,0,0.2,1);
        }
        .animate-slide-in-left {
          animation: slide-in-from-left 0.3s cubic-bezier(0.4,0,0.2,1);
        }
      `}</style>
    </>
  )
}
