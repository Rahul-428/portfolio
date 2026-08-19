import React from 'react'
import { Link } from 'react-router-dom'
import { useContentStore } from '../context/ContentContext.jsx'

const socialKeys = ['github', 'linkedin', 'twitter', 'instagram', 'behance']

export default function Footer() {
  const { content } = useContentStore()
  const { site } = content
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-ink/10 bg-ink text-paper">
      <div className="container-page grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-semibold">{site.logoText || site.title}</p>
          <p className="mt-3 max-w-xs font-body text-sm text-paper/70">{site.footerNote}</p>
        </div>

        <div>
          <p className="eyebrow text-paper/50">Contact</p>
          <ul className="mt-3 space-y-2 font-body text-sm text-paper/80">
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-brass">
                {site.email}
              </a>
            </li>
            {site.phone && <li>{site.phone}</li>}
            {site.location && <li>{site.location}</li>}
          </ul>
        </div>

        <div>
          <p className="eyebrow text-paper/50">Elsewhere</p>
          <ul className="mt-3 space-y-2 font-body text-sm text-paper/80">
            {socialKeys
              .filter((key) => site.social?.[key])
              .map((key) => (
                <li key={key}>
                  <a
                    href={site.social[key]}
                    target="_blank"
                    rel="noreferrer"
                    className="capitalize hover:text-brass"
                  >
                    {key}
                  </a>
                </li>
              ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-paper/50 md:flex-row">
          <p>© {year} {site.title}. All rights reserved.</p>
          <Link to="/admin" className="hover:text-paper/80">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  )
}
