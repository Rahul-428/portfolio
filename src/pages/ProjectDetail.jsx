import React from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { useContentStore } from '../context/ContentContext.jsx'
import CaseStudySection from '../components/CaseStudySection.jsx'
import usePageMeta from '../hooks/usePageMeta.js'

export default function ProjectDetail() {
  const { categorySlug, projectSlug } = useParams()
  const { content } = useContentStore()

  const category = content.categories.find((c) => c.slug === categorySlug)
  const project = content.projects.find(
    (p) => p.slug === projectSlug && p.categoryId === category?.id
  )

  usePageMeta(
    project ? project.title : 'Project',
    project ? project.shortDescription : ''
  )

  if (!category || !project) return <Navigate to="/projects" replace />

  return (
    <article>
      {/* Header */}
      <div className="border-b border-ink/10 bg-white">
        <div className="container-page py-14 md:py-20">
          <Link
            to={`/projects/${category.slug}`}
            className="font-body text-sm text-ink/50 hover:text-ink"
          >
            ← {category.name}
          </Link>
          <h1 className="mt-4 font-display text-4xl font-semibold text-ink md:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl font-body text-lg text-ink/60">{project.shortDescription}</p>

          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-ink/10 pt-8 sm:grid-cols-4">
            {project.client && (
              <div>
                <dt className="eyebrow text-ink/40">Client</dt>
                <dd className="mt-1 font-body text-sm text-ink">{project.client}</dd>
              </div>
            )}
            {project.role && (
              <div>
                <dt className="eyebrow text-ink/40">Role</dt>
                <dd className="mt-1 font-body text-sm text-ink">{project.role}</dd>
              </div>
            )}
            {project.date && (
              <div>
                <dt className="eyebrow text-ink/40">Date</dt>
                <dd className="mt-1 font-body text-sm text-ink">
                  {new Date(project.date).toLocaleDateString(undefined, {
                    year: 'numeric',
                    month: 'long',
                  })}
                </dd>
              </div>
            )}
            {project.tools?.length > 0 && (
              <div>
                <dt className="eyebrow text-ink/40">Tools</dt>
                <dd className="mt-1 font-body text-sm text-ink">{project.tools.join(', ')}</dd>
              </div>
            )}
          </dl>

          {(project.liveUrl || project.repoUrl) && (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-ink px-5 py-2.5 font-body text-sm font-medium text-paper hover:bg-ink/80"
                >
                  View Live →
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-ink/20 px-5 py-2.5 font-body text-sm font-medium text-ink hover:border-ink"
                >
                  Source Code
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Cover image */}
      <div className="overflow-hidden">
        <img src={project.coverImage} alt={project.title} className="max-h-[560px] w-full object-cover" />
      </div>

      {/* Case study body */}
      <div className="container-page py-16 md:py-20">
        {project.briefing && (
          <div className="border-b border-ink/10 pb-10">
            <p className="max-w-3xl font-display text-2xl leading-snug text-ink md:text-3xl">
              {project.briefing}
            </p>
          </div>
        )}

        {project.problemContext && (
          <CaseStudySection eyebrow="01" title="Problem Context">
            <p>{project.problemContext}</p>
          </CaseStudySection>
        )}

        {project.targetUsers && (
          <CaseStudySection eyebrow="02" title="Target Users">
            <p>{project.targetUsers}</p>
          </CaseStudySection>
        )}

        {project.challenge && (
          <CaseStudySection eyebrow="03" title="The Challenge">
            <p>{project.challenge}</p>
          </CaseStudySection>
        )}

        {project.solutionApproach && (
          <CaseStudySection eyebrow="04" title="Solution Approach">
            <p>{project.solutionApproach}</p>
          </CaseStudySection>
        )}

        {project.keyFeatures?.length > 0 && (
          <CaseStudySection eyebrow="05" title="Key Features">
            <ul className="space-y-2">
              {project.keyFeatures.map((feature, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </CaseStudySection>
        )}

        {project.uxDecisions && (
          <CaseStudySection eyebrow="06" title="UX Decisions">
            <p>{project.uxDecisions}</p>
          </CaseStudySection>
        )}

        {project.frontendEngineering && (
          <CaseStudySection eyebrow="07" title="Frontend & UX Engineering">
            <p>{project.frontendEngineering}</p>
          </CaseStudySection>
        )}

        {project.resultsImpact && (
          <CaseStudySection eyebrow="08" title="Results & Impact">
            <p>{project.resultsImpact}</p>
          </CaseStudySection>
        )}

        {project.tools?.length > 0 && (
          <CaseStudySection eyebrow="09" title="Technologies Used">
            <div className="flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-ink/15 px-3 py-1 font-mono text-xs text-ink/70"
                >
                  {tool}
                </span>
              ))}
            </div>
          </CaseStudySection>
        )}

        {project.skillsDemonstrated?.length > 0 && (
          <CaseStudySection eyebrow="10" title="Skills Demonstrated">
            <ul className="space-y-2">
              {project.skillsDemonstrated.map((skill, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </CaseStudySection>
        )}
      </div>

      {/* Gallery */}
      {project.gallery?.length > 0 && (
        <div className="border-t border-ink/10 bg-white">
          <div className="container-page py-16 md:py-24">
            <p className="eyebrow text-brass">Gallery</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {project.gallery.map((img, i) => (
                <div key={i} className="overflow-hidden rounded-xl">
                  <img src={img} alt={`${project.title} screenshot ${i + 1}`} className="w-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </article>
  )
}
