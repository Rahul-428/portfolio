import React, { useState } from 'react'
import { useContentStore } from '../context/ContentContext.jsx'
import { Field, TextInput, TextArea, Select, Button } from './FormFields.jsx'
import ImageUploadField from './ImageUploadField.jsx'
import GalleryUploadField from './GalleryUploadField.jsx'

const emptyProject = {
  title: '',
  categoryId: '',
  coverImage: '',
  shortDescription: '',
  briefing: '',
  problemContext: '',
  targetUsers: '',
  challenge: '',
  solutionApproach: '',
  keyFeatures: [],
  uxDecisions: '',
  frontendEngineering: '',
  resultsImpact: '',
  client: '',
  date: '',
  role: '',
  tools: [],
  skillsDemonstrated: [],
  gallery: [],
  liveUrl: '',
  repoUrl: '',
  featured: false,
}

function listToText(list) {
  return (list || []).join('\n')
}

function textToList(text) {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
}

export default function ProjectForm({ project, onDone }) {
  const { content, addProject, updateProject } = useContentStore()
  const [form, setForm] = useState(
    project
      ? { ...emptyProject, ...project }
      : { ...emptyProject, categoryId: content.categories[0]?.id || '' }
  )

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.categoryId) {
      alert('Please create a category first, then add a project.')
      return
    }
    if (!form.coverImage) {
      alert('Please add a cover image (URL or upload) before saving.')
      return
    }
    const cleaned = { ...form, gallery: form.gallery.filter(Boolean) }
    if (project) {
      updateProject(project.id, cleaned)
    } else {
      addProject(cleaned)
    }
    onDone()
  }

  return (
    <div>
      <button onClick={onDone} className="font-body text-sm text-ink/50 hover:text-ink">
        ← Back to projects
      </button>
      <h1 className="mt-3 font-display text-3xl font-semibold text-ink">
        {project ? 'Edit project' : 'New project'}
      </h1>

      <form onSubmit={handleSubmit} className="mt-6 max-w-2xl space-y-6">
        {/* Basics */}
        <section className="space-y-4 rounded-xl border border-ink/10 bg-white p-6">
          <p className="font-display text-lg font-semibold text-ink">Basics</p>

          <Field label="Title">
            <TextInput required value={form.title} onChange={(e) => set('title', e.target.value)} />
          </Field>

          <Field label="Category">
            <Select
              required
              value={form.categoryId}
              onChange={(e) => set('categoryId', e.target.value)}
            >
              <option value="" disabled>
                Select a category
              </option>
              {content.categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </Select>
          </Field>

          <ImageUploadField
            label="Cover image"
            hint="Paste a URL, or upload a photo/screenshot from your device or phone gallery."
            value={form.coverImage}
            onChange={(val) => set('coverImage', val)}
          />

          <Field label="Short description" hint="Shown on cards and category listing.">
            <TextArea
              rows={2}
              required
              value={form.shortDescription}
              onChange={(e) => set('shortDescription', e.target.value)}
            />
          </Field>
        </section>

        {/* Case study */}
        <section className="space-y-4 rounded-xl border border-ink/10 bg-white p-6">
          <p className="font-display text-lg font-semibold text-ink">Case Study</p>
          <p className="-mt-2 font-body text-xs text-ink/40">
            These sections build the full project detail page, in this order.
          </p>

          <Field label="Briefing" hint="A complete, high-level overview — shown first, in large type.">
            <TextArea rows={3} value={form.briefing} onChange={(e) => set('briefing', e.target.value)} />
          </Field>

          <Field label="Problem Context">
            <TextArea
              rows={3}
              value={form.problemContext}
              onChange={(e) => set('problemContext', e.target.value)}
            />
          </Field>

          <Field label="Target Users">
            <TextArea
              rows={3}
              value={form.targetUsers}
              onChange={(e) => set('targetUsers', e.target.value)}
            />
          </Field>

          <Field label="The Challenge">
            <TextArea rows={3} value={form.challenge} onChange={(e) => set('challenge', e.target.value)} />
          </Field>

          <Field label="Solution Approach">
            <TextArea
              rows={4}
              value={form.solutionApproach}
              onChange={(e) => set('solutionApproach', e.target.value)}
            />
          </Field>

          <Field label="Key Features" hint="One feature per line.">
            <TextArea
              rows={6}
              value={listToText(form.keyFeatures)}
              onChange={(e) => set('keyFeatures', textToList(e.target.value))}
            />
          </Field>

          <Field label="UX Decisions">
            <TextArea
              rows={4}
              value={form.uxDecisions}
              onChange={(e) => set('uxDecisions', e.target.value)}
            />
          </Field>

          <Field label="Frontend & UX Engineering">
            <TextArea
              rows={4}
              value={form.frontendEngineering}
              onChange={(e) => set('frontendEngineering', e.target.value)}
            />
          </Field>

          <Field label="Results & Impact">
            <TextArea
              rows={4}
              value={form.resultsImpact}
              onChange={(e) => set('resultsImpact', e.target.value)}
            />
          </Field>

          <Field label="Skills Demonstrated" hint="One skill per line.">
            <TextArea
              rows={5}
              value={listToText(form.skillsDemonstrated)}
              onChange={(e) => set('skillsDemonstrated', textToList(e.target.value))}
            />
          </Field>
        </section>

        {/* Details */}
        <section className="grid grid-cols-2 gap-4 rounded-xl border border-ink/10 bg-white p-6">
          <p className="col-span-2 font-display text-lg font-semibold text-ink">Details</p>
          <Field label="Client">
            <TextInput value={form.client} onChange={(e) => set('client', e.target.value)} />
          </Field>
          <Field label="Role">
            <TextInput value={form.role} onChange={(e) => set('role', e.target.value)} />
          </Field>
          <Field label="Date">
            <TextInput type="date" value={form.date} onChange={(e) => set('date', e.target.value)} />
          </Field>
          <Field label="Technologies Used" hint="Comma-separated.">
            <TextInput
              value={form.tools.join(', ')}
              onChange={(e) =>
                set(
                  'tools',
                  e.target.value.split(',').map((t) => t.trim()).filter(Boolean)
                )
              }
            />
          </Field>
          <Field label="Live URL">
            <TextInput value={form.liveUrl} onChange={(e) => set('liveUrl', e.target.value)} />
          </Field>
          <Field label="Repository URL">
            <TextInput value={form.repoUrl} onChange={(e) => set('repoUrl', e.target.value)} />
          </Field>
        </section>

        {/* Gallery + featured */}
        <section className="space-y-4 rounded-xl border border-ink/10 bg-white p-6">
          <GalleryUploadField
            label="Gallery images"
            hint="Add screenshots via URL, or upload straight from your device or phone gallery."
            images={form.gallery}
            onChange={(imgs) => set('gallery', imgs)}
          />

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => set('featured', e.target.checked)}
            />
            <span className="font-body text-sm text-ink">Feature on home page</span>
          </label>
        </section>

        <div className="flex gap-3">
          <Button type="submit">{project ? 'Save changes' : 'Create project'}</Button>
          <Button type="button" variant="secondary" onClick={onDone}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}
