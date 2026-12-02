/**
 * usePageMeta — sets document.title and meta[name=description] dynamically
 * so every public page gets its own SEO-friendly title/description.
 */
import { useEffect } from 'react'

const BASE_TITLE = 'Rahul Mathur — Full-Stack & Mobile App Developer'

export default function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | Rahul Mathur` : BASE_TITLE
    if (description) {
      const meta = document.querySelector('meta[name="description"]')
      if (meta) meta.setAttribute('content', description)
    }
    return () => {
      document.title = BASE_TITLE
    }
  }, [title, description])
}
