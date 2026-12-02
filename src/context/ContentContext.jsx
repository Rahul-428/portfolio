import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import defaultContent from '../data/defaultContent.js'
import {
  loadContent,
  saveContent,
  clearContent,
  getStoredSeedVersion,
  setStoredSeedVersion,
} from '../utils/storage.js'

const ContentContext = createContext(null)

function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
}

function makeId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`
}

export function ContentProvider({ children }) {
  const [content, setContent] = useState(() => {
    const seedVersion = defaultContent.seedVersion || 1
    const storedVersion = getStoredSeedVersion()
    if (storedVersion < seedVersion) {
      // The starter content bundled in this build is newer than whatever is
      // cached in this browser (or nothing is cached yet) — use the fresh
      // starter content instead of stale/placeholder data.
      setStoredSeedVersion(seedVersion)
      return defaultContent
    }
    return loadContent(defaultContent)
  })

  useEffect(() => {
    saveContent(content)
  }, [content])

  const updateSite = useCallback((patch) => {
    setContent((prev) => ({ ...prev, site: { ...prev.site, ...patch } }))
  }, [])

  const updateHome = useCallback((patch) => {
    setContent((prev) => ({ ...prev, home: { ...prev.home, ...patch } }))
  }, [])

  // --- Categories ---
  const addCategory = useCallback((category) => {
    setContent((prev) => ({
      ...prev,
      categories: [
        ...prev.categories,
        {
          id: makeId('cat'),
          slug: slugify(category.name || 'category'),
          ...category,
        },
      ],
    }))
  }, [])

  const updateCategory = useCallback((id, patch) => {
    setContent((prev) => ({
      ...prev,
      categories: prev.categories.map((c) =>
        c.id === id
          ? { ...c, ...patch, slug: patch.name ? slugify(patch.name) : c.slug }
          : c
      ),
    }))
  }, [])

  const deleteCategory = useCallback((id) => {
    setContent((prev) => ({
      ...prev,
      categories: prev.categories.filter((c) => c.id !== id),
      projects: prev.projects.filter((p) => p.categoryId !== id),
    }))
  }, [])

  // --- Projects ---
  const addProject = useCallback((project) => {
    setContent((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          id: makeId('proj'),
          slug: slugify(project.title || 'project'),
          gallery: [],
          tools: [],
          featured: false,
          ...project,
        },
      ],
    }))
  }, [])

  const updateProject = useCallback((id, patch) => {
    setContent((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === id
          ? { ...p, ...patch, slug: patch.title ? slugify(patch.title) : p.slug }
          : p
      ),
    }))
  }, [])

  const deleteProject = useCallback((id) => {
    setContent((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }))
  }, [])

  const updateResume = useCallback((patch) => {
    setContent((prev) => ({ ...prev, resume: { ...(prev.resume || {}), ...patch } }))
  }, [])

  // --- Whole-site utilities ---
  const resetToDefault = useCallback(() => {
    clearContent()
    setStoredSeedVersion(defaultContent.seedVersion || 1)
    setContent(defaultContent)
  }, [])

  const importContent = useCallback((json) => {
    setContent(json)
  }, [])

  const exportContent = useCallback(() => content, [content])

  const value = {
    content,
    updateSite,
    updateHome,
    updateResume,
    addCategory,
    updateCategory,
    deleteCategory,
    addProject,
    updateProject,
    deleteProject,
    resetToDefault,
    importContent,
    exportContent,
    slugify,
  }

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
}

export function useContentStore() {
  const ctx = useContext(ContentContext)
  if (!ctx) throw new Error('useContentStore must be used within ContentProvider')
  return ctx
}
