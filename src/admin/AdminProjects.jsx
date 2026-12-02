import React, { useState } from 'react'
import { useContentStore } from '../context/ContentContext.jsx'
import { Button } from './FormFields.jsx'
import ProjectForm from './ProjectForm.jsx'

export default function AdminProjects() {
  const { content, deleteProject } = useContentStore()
  const [editingProject, setEditingProject] = useState(null)
  const [creating, setCreating] = useState(false)

  function handleDelete(project) {
    if (confirm(`Delete "${project.title}"? This cannot be undone.`)) {
      deleteProject(project.id)
    }
  }

  if (creating || editingProject) {
    return (
      <ProjectForm
        project={editingProject}
        onDone={() => {
          setCreating(false)
          setEditingProject(null)
        }}
      />
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <p className="eyebrow text-brass">Content</p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink">Projects</h1>
        </div>
        <Button onClick={() => setCreating(true)}>+ New project</Button>
      </div>

      <div className="mt-8 overflow-hidden rounded-xl border border-ink/10 bg-white">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-ink/10 bg-ink/[0.03]">
              <th className="px-4 py-3 font-body text-xs font-medium uppercase tracking-wide text-ink/50">
                Project
              </th>
              <th className="px-4 py-3 font-body text-xs font-medium uppercase tracking-wide text-ink/50">
                Category
              </th>
              <th className="px-4 py-3 font-body text-xs font-medium uppercase tracking-wide text-ink/50">
                Featured
              </th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {content.projects.map((project) => {
              const category = content.categories.find((c) => c.id === project.categoryId)
              return (
                <tr key={project.id} className="border-b border-ink/5 last:border-0">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={project.coverImage}
                        alt=""
                        className="h-10 w-10 rounded-md object-cover"
                      />
                      <span className="font-body text-sm font-medium text-ink">{project.title}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-body text-sm text-ink/60">{category?.name || '—'}</td>
                  <td className="px-4 py-3 font-body text-sm text-ink/60">
                    {project.featured ? 'Yes' : 'No'}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => setEditingProject(project)}
                      className="mr-4 font-body text-xs font-medium text-ink/70 hover:text-ink"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(project)}
                      className="font-body text-xs font-medium text-red-500 hover:text-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        {content.projects.length === 0 && (
          <p className="p-6 font-body text-sm text-ink/50">No projects yet. Create your first one.</p>
        )}
      </div>
    </div>
  )
}
