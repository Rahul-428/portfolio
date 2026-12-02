import React from 'react'

export default function CaseStudySection({ eyebrow, title, children }) {
  return (
    <section className="border-b border-ink/10 py-10 first:pt-0 last:border-0">
      <div className="grid gap-3 md:grid-cols-[220px_1fr] md:gap-10">
        <div>
          {eyebrow && <p className="eyebrow text-brass">{eyebrow}</p>}
          <h2 className="mt-1 font-display text-2xl font-semibold text-ink">{title}</h2>
        </div>
        <div className="max-w-2xl font-body text-base leading-relaxed text-ink/75">{children}</div>
      </div>
    </section>
  )
}
