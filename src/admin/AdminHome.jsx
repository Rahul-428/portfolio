import React, { useState } from 'react'
import { useContentStore } from '../context/ContentContext.jsx'
import { Field, TextInput, TextArea, Button } from './FormFields.jsx'
import ImageUploadField from './ImageUploadField.jsx'

export default function AdminHome() {
  const { content, updateHome } = useContentStore()
  const [form, setForm] = useState(content.home)
  const [saved, setSaved] = useState(false)

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }))
    setSaved(false)
  }

  function setStat(index, key, value) {
    const stats = [...form.stats]
    stats[index] = { ...stats[index], [key]: value }
    set('stats', stats)
  }

  function addStat() {
    set('stats', [...form.stats, { label: 'New stat', value: '0' }])
  }

  function removeStat(index) {
    set('stats', form.stats.filter((_, i) => i !== index))
  }

  function setSkills(value) {
    set('skills', value.split(',').map((s) => s.trim()).filter(Boolean))
  }

  function handleSave(e) {
    e.preventDefault()
    updateHome(form)
    setSaved(true)
  }

  return (
    <div>
      <p className="eyebrow text-brass">Content</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-ink">Home Page</h1>

      <form onSubmit={handleSave} className="mt-8 max-w-2xl space-y-8">
        <section className="space-y-4 rounded-xl border border-ink/10 bg-white p-6">
          <p className="font-display text-lg font-semibold text-ink">Hero</p>
          <Field label="Eyebrow text">
            <TextInput value={form.heroEyebrow} onChange={(e) => set('heroEyebrow', e.target.value)} />
          </Field>
          <Field label="Headline">
            <TextArea rows={2} value={form.heroTitle} onChange={(e) => set('heroTitle', e.target.value)} />
          </Field>
          <Field label="Subtitle">
            <TextArea rows={3} value={form.heroSubtitle} onChange={(e) => set('heroSubtitle', e.target.value)} />
          </Field>
          <ImageUploadField
            label="Hero image"
            hint="Paste a URL, or upload a photo from your device or gallery."
            value={form.heroImage}
            onChange={(val) => set('heroImage', val)}
          />
        </section>

        <section className="space-y-4 rounded-xl border border-ink/10 bg-white p-6">
          <p className="font-display text-lg font-semibold text-ink">About</p>
          <Field label="Section heading">
            <TextInput value={form.aboutHeading} onChange={(e) => set('aboutHeading', e.target.value)} />
          </Field>
          <Field label="About text">
            <TextArea rows={4} value={form.aboutText} onChange={(e) => set('aboutText', e.target.value)} />
          </Field>
          <Field label="Skills" hint="Comma-separated list.">
            <TextInput value={form.skills.join(', ')} onChange={(e) => setSkills(e.target.value)} />
          </Field>
        </section>

        <section className="space-y-4 rounded-xl border border-ink/10 bg-white p-6">
          <div className="flex items-center justify-between">
            <p className="font-display text-lg font-semibold text-ink">Stats</p>
            <Button type="button" variant="secondary" onClick={addStat}>
              + Add stat
            </Button>
          </div>
          {form.stats.map((stat, i) => (
            <div key={i} className="flex items-end gap-3">
              <Field label="Value" children={
                <TextInput value={stat.value} onChange={(e) => setStat(i, 'value', e.target.value)} />
              } />
              <Field label="Label" children={
                <TextInput value={stat.label} onChange={(e) => setStat(i, 'label', e.target.value)} />
              } />
              <Button type="button" variant="danger" onClick={() => removeStat(i)}>
                Remove
              </Button>
            </div>
          ))}
        </section>

        <section className="space-y-4 rounded-xl border border-ink/10 bg-white p-6">
          <p className="font-display text-lg font-semibold text-ink">Call to action</p>
          <Field label="Heading">
            <TextInput value={form.ctaHeading} onChange={(e) => set('ctaHeading', e.target.value)} />
          </Field>
          <Field label="Button label">
            <TextInput value={form.ctaButtonLabel} onChange={(e) => set('ctaButtonLabel', e.target.value)} />
          </Field>
        </section>

        <div className="flex items-center gap-4">
          <Button type="submit">Save changes</Button>
          {saved && <span className="font-body text-sm text-moss">Saved ✓</span>}
        </div>
      </form>
    </div>
  )
}
