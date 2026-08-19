import React, { useRef, useState } from 'react'
import { useContentStore } from '../context/ContentContext.jsx'
import { Field, TextInput, TextArea, Button } from './FormFields.jsx'
import { getStoredPassword, setStoredPassword } from '../utils/storage.js'

const DEFAULT_PASSWORD = 'admin123'

export default function AdminSettings() {
  const { content, updateSite, exportContent, importContent, resetToDefault } = useContentStore()
  const [form, setForm] = useState(content.site)
  const [saved, setSaved] = useState(false)
  const fileInputRef = useRef(null)

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [passwordMsg, setPasswordMsg] = useState('')

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }))
    setSaved(false)
  }

  function setSocial(key, value) {
    set('social', { ...form.social, [key]: value })
  }

  function handleSave(e) {
    e.preventDefault()
    updateSite(form)
    setSaved(true)
  }

  function handlePasswordChange(e) {
    e.preventDefault()
    const stored = getStoredPassword(DEFAULT_PASSWORD)
    if (currentPassword !== stored) {
      setPasswordMsg('Current password is incorrect.')
      return
    }
    if (newPassword.length < 4) {
      setPasswordMsg('New password must be at least 4 characters.')
      return
    }
    setStoredPassword(newPassword)
    setCurrentPassword('')
    setNewPassword('')
    setPasswordMsg('Password updated ✓')
  }

  function handleExport() {
    const data = JSON.stringify(exportContent(), null, 2)
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'portfolio-content-backup.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  function handleImportClick() {
    fileInputRef.current?.click()
  }

  function handleImportFile(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const json = JSON.parse(reader.result)
        importContent(json)
        alert('Content imported successfully.')
      } catch (err) {
        alert('That file could not be read as valid site content JSON.')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  function handleReset() {
    if (confirm('Reset all content to the factory defaults? This cannot be undone.')) {
      resetToDefault()
    }
  }

  return (
    <div>
      <p className="eyebrow text-brass">Configuration</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-ink">Settings</h1>

      <form onSubmit={handleSave} className="mt-8 max-w-2xl space-y-6">
        <section className="space-y-4 rounded-xl border border-ink/10 bg-white p-6">
          <p className="font-display text-lg font-semibold text-ink">Site info</p>
          <Field label="Site title / name">
            <TextInput value={form.title} onChange={(e) => set('title', e.target.value)} />
          </Field>
          <Field label="Logo text" hint="Shown in the header, e.g. initials.">
            <TextInput value={form.logoText} onChange={(e) => set('logoText', e.target.value)} />
          </Field>
          <Field label="Tagline">
            <TextInput value={form.tagline} onChange={(e) => set('tagline', e.target.value)} />
          </Field>
          <Field label="Email">
            <TextInput value={form.email} onChange={(e) => set('email', e.target.value)} />
          </Field>
          <Field label="Phone">
            <TextInput value={form.phone} onChange={(e) => set('phone', e.target.value)} />
          </Field>
          <Field label="Location">
            <TextInput value={form.location} onChange={(e) => set('location', e.target.value)} />
          </Field>
          <Field label="Footer note">
            <TextArea rows={2} value={form.footerNote} onChange={(e) => set('footerNote', e.target.value)} />
          </Field>
        </section>

        <section className="space-y-4 rounded-xl border border-ink/10 bg-white p-6">
          <p className="font-display text-lg font-semibold text-ink">Social links</p>
          {Object.keys(form.social || {}).map((key) => (
            <Field key={key} label={key[0].toUpperCase() + key.slice(1)}>
              <TextInput value={form.social[key]} onChange={(e) => setSocial(key, e.target.value)} />
            </Field>
          ))}
        </section>

        <div className="flex items-center gap-4">
          <Button type="submit">Save changes</Button>
          {saved && <span className="font-body text-sm text-moss">Saved ✓</span>}
        </div>
      </form>

      <form onSubmit={handlePasswordChange} className="mt-10 max-w-2xl space-y-4 rounded-xl border border-ink/10 bg-white p-6">
        <p className="font-display text-lg font-semibold text-ink">Change admin password</p>
        <Field label="Current password">
          <TextInput
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />
        </Field>
        <Field label="New password">
          <TextInput
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </Field>
        {passwordMsg && <p className="font-body text-sm text-ink/60">{passwordMsg}</p>}
        <Button type="submit">Update password</Button>
      </form>

      <section className="mt-10 max-w-2xl space-y-4 rounded-xl border border-ink/10 bg-white p-6">
        <p className="font-display text-lg font-semibold text-ink">Backup & restore</p>
        <p className="font-body text-sm text-ink/60">
          Download a backup of all your content, or restore from a previously saved file.
          Do this before clearing your browser data.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button type="button" variant="secondary" onClick={handleExport}>
            Export content (.json)
          </Button>
          <Button type="button" variant="secondary" onClick={handleImportClick}>
            Import content (.json)
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={handleImportFile}
          />
        </div>
      </section>

      <section className="mt-10 max-w-2xl space-y-4 rounded-xl border border-red-200 bg-white p-6">
        <p className="font-display text-lg font-semibold text-red-600">Danger zone</p>
        <p className="font-body text-sm text-ink/60">
          Reset all content back to the original demo content. This deletes your categories,
          projects, and settings changes.
        </p>
        <Button type="button" variant="danger" onClick={handleReset}>
          Reset to default content
        </Button>
      </section>
    </div>
  )
}
