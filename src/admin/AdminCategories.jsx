import React, { useState } from 'react'
import { useContentStore } from '../context/ContentContext.jsx'
import { Field, TextInput, TextArea, Button } from './FormFields.jsx'
import ImageUploadField from './ImageUploadField.jsx'

const emptyCategory = { name: '', description: '', coverImage: '' }

export default function AdminCategories() {
  const { content, addCategory, updateCategory, deleteCategory } = useContentStore()
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyCategory)
  const [showForm, setShowForm] = useState(false)

  function startNew() {
    setEditingId(null)
    setForm(emptyCategory)
    setShowForm(true)
  }

  function startEdit(cat) {
    setEditingId(cat.id)
    setForm({ name: cat.name, description: cat.description, coverImage: cat.coverImage })
    setShowForm(true)
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (editingId) {
      updateCategory(editingId, { ...form, shortName: form.name })
    } else {
      addCategory({ ...form, shortName: form.name })
    }
    setShowForm(false)
    setForm(emptyCategory)
    setEditingId(null)
  }

  function handleDelete(cat) {
    if (confirm(`Delete "${cat.name}"? Projects inside it will also be deleted.`)) {
      deleteCategory(cat.id)
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <p className="eyebrow text-brass">Content</p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink">Categories</h1>
        </div>
        <Button onClick={startNew}>+ New category</Button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mt-6 max-w-xl space-y-4 rounded-xl border border-ink/10 bg-white p-6"
        >
          <p className="font-display text-lg font-semibold text-ink">
            {editingId ? 'Edit category' : 'New category'}
          </p>
          <Field label="Name" hint="e.g. Web Software, Mobile App, Web Design, UX/UI">
            <TextInput
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
          </Field>
          <Field label="Description">
            <TextArea
              rows={3}
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            />
          </Field>
          <ImageUploadField
            label="Cover image"
            hint="Paste a URL, or upload an image from your device or gallery."
            value={form.coverImage}
            onChange={(val) => setForm((f) => ({ ...f, coverImage: val }))}
          />
          <div className="flex gap-3">
            <Button type="submit">{editingId ? 'Save changes' : 'Create category'}</Button>
            <Button type="button" variant="secondary" onClick={() => setShowForm(false)}>
              Cancel
            </Button>
          </div>
        </form>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {content.categories.map((cat) => (
          <div key={cat.id} className="flex gap-4 rounded-xl border border-ink/10 bg-white p-4">
            <img src={cat.coverImage} alt="" className="h-20 w-20 shrink-0 rounded-lg object-cover" />
            <div className="min-w-0 flex-1">
              <p className="font-display text-base font-semibold text-ink">{cat.name}</p>
              <p className="mt-1 line-clamp-2 font-body text-xs text-ink/50">{cat.description}</p>
              <div className="mt-3 flex gap-3">
                <button
                  onClick={() => startEdit(cat)}
                  className="font-body text-xs font-medium text-ink/70 hover:text-ink"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(cat)}
                  className="font-body text-xs font-medium text-red-500 hover:text-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
