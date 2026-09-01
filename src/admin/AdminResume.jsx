import React, { useState } from 'react'
import { useContentStore } from '../context/ContentContext.jsx'
import { Field, TextInput, TextArea, Button } from './FormFields.jsx'

/*
  AdminResume — edits content.resume inside ContentContext.
  Structure mirrors the Resume page sections.
*/

const DEFAULT_RESUME = {
  summary: '',
  experience: [],
  selectedProjects: [],
  additionalProjects: [],
  education: [],
  certifications: [],
  deploymentNotes: '',
  uxStrengths: '',
}

export default function AdminResume() {
  const { content, updateResume } = useContentStore()
  const resume = content.resume || DEFAULT_RESUME
  const [form, setForm] = useState(resume)
  const [saved, setSaved] = useState(false)

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }))
    setSaved(false)
  }

  // ── Experience helpers ─────────────────────────────────────
  function setExp(i, key, val) {
    const arr = [...(form.experience || [])]
    arr[i] = { ...arr[i], [key]: val }
    set('experience', arr)
  }
  function addExp() {
    set('experience', [...(form.experience || []), { role: '', company: '', period: '', bullets: '' }])
  }
  function removeExp(i) {
    set('experience', (form.experience || []).filter((_, idx) => idx !== i))
  }

  // ── Selected projects helpers ──────────────────────────────
  function setProj(i, key, val) {
    const arr = [...(form.selectedProjects || [])]
    arr[i] = { ...arr[i], [key]: val }
    set('selectedProjects', arr)
  }
  function addProj() {
    set('selectedProjects', [...(form.selectedProjects || []), { name: '', stack: '', bullets: '' }])
  }
  function removeProj(i) {
    set('selectedProjects', (form.selectedProjects || []).filter((_, idx) => idx !== i))
  }

  // ── Additional projects ────────────────────────────────────
  function setAddlProj(i, key, val) {
    const arr = [...(form.additionalProjects || [])]
    arr[i] = { ...arr[i], [key]: val }
    set('additionalProjects', arr)
  }
  function addAddlProj() {
    set('additionalProjects', [...(form.additionalProjects || []), { name: '', stack: '', bullets: '' }])
  }
  function removeAddlProj(i) {
    set('additionalProjects', (form.additionalProjects || []).filter((_, idx) => idx !== i))
  }

  // ── Education helpers ──────────────────────────────────────
  function setEdu(i, key, val) {
    const arr = [...(form.education || [])]
    arr[i] = { ...arr[i], [key]: val }
    set('education', arr)
  }
  function addEdu() {
    set('education', [...(form.education || []), { degree: '', institution: '', period: '' }])
  }
  function removeEdu(i) {
    set('education', (form.education || []).filter((_, idx) => idx !== i))
  }

  // ── Certifications helpers ─────────────────────────────────
  function setCert(i, key, val) {
    const arr = [...(form.certifications || [])]
    arr[i] = { ...arr[i], [key]: val }
    set('certifications', arr)
  }
  function addCert() {
    set('certifications', [...(form.certifications || []), { name: '', issuer: '' }])
  }
  function removeCert(i) {
    set('certifications', (form.certifications || []).filter((_, idx) => idx !== i))
  }

  function handleSave(e) {
    e.preventDefault()
    updateResume(form)
    setSaved(true)
  }

  const inputCls = 'w-full rounded-lg border border-ink/20 bg-paper px-3 py-2 font-body text-sm text-ink focus:border-brass focus:outline-none'
  const areaCls = inputCls + ' resize-y'
  const secCls = 'space-y-4 rounded-xl border border-ink/10 bg-white p-6'
  const itemCls = 'rounded-lg border border-ink/10 bg-paper/60 p-4 space-y-3'

  return (
    <div>
      <p className="eyebrow text-brass">Content</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-ink">Resume</h1>
      <p className="mt-1 font-body text-sm text-ink/50">
        Edit your resume content. Changes appear instantly on the <a href="/resume" target="_blank" className="underline hover:text-brass">/resume page</a>.
      </p>

      <form onSubmit={handleSave} className="mt-8 max-w-3xl space-y-8">

        {/* Summary */}
        <div className={secCls}>
          <p className="font-display text-lg font-semibold text-ink">Professional Summary</p>
          <textarea
            rows={6}
            value={form.summary}
            onChange={(e) => set('summary', e.target.value)}
            className={areaCls}
            placeholder="Full-Stack Developer with 4+ years of experience..."
          />
        </div>

        {/* Experience */}
        <div className={secCls}>
          <div className="flex items-center justify-between">
            <p className="font-display text-lg font-semibold text-ink">Professional Experience</p>
            <Button type="button" variant="secondary" onClick={addExp}>+ Add Role</Button>
          </div>
          {(form.experience || []).map((exp, i) => (
            <div key={i} className={itemCls}>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-body text-xs font-medium text-ink/60">Role / Title</label>
                  <input className={inputCls} value={exp.role} onChange={(e) => setExp(i, 'role', e.target.value)} placeholder="Full-Stack Developer" />
                </div>
                <div>
                  <label className="mb-1 block font-body text-xs font-medium text-ink/60">Company</label>
                  <input className={inputCls} value={exp.company} onChange={(e) => setExp(i, 'company', e.target.value)} placeholder="RSWM Ltd." />
                </div>
                <div>
                  <label className="mb-1 block font-body text-xs font-medium text-ink/60">Period</label>
                  <input className={inputCls} value={exp.period} onChange={(e) => setExp(i, 'period', e.target.value)} placeholder="2023 – Present" />
                </div>
              </div>
              <div>
                <label className="mb-1 block font-body text-xs font-medium text-ink/60">Bullet points (one per line)</label>
                <textarea rows={5} className={areaCls} value={exp.bullets} onChange={(e) => setExp(i, 'bullets', e.target.value)} placeholder="Built responsive interfaces...&#10;Designed and developed enterprise portals..." />
              </div>
              <button type="button" onClick={() => removeExp(i)} className="font-body text-xs text-red-500 hover:text-red-700">Remove</button>
            </div>
          ))}
        </div>

        {/* Selected Projects */}
        <div className={secCls}>
          <div className="flex items-center justify-between">
            <p className="font-display text-lg font-semibold text-ink">Selected Full-Stack Projects</p>
            <Button type="button" variant="secondary" onClick={addProj}>+ Add Project</Button>
          </div>
          {(form.selectedProjects || []).map((proj, i) => (
            <div key={i} className={itemCls}>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-body text-xs font-medium text-ink/60">Project name</label>
                  <input className={inputCls} value={proj.name} onChange={(e) => setProj(i, 'name', e.target.value)} placeholder="Labor Management System" />
                </div>
                <div>
                  <label className="mb-1 block font-body text-xs font-medium text-ink/60">Tech stack</label>
                  <input className={inputCls} value={proj.stack} onChange={(e) => setProj(i, 'stack', e.target.value)} placeholder="React · Node.js · PostgreSQL" />
                </div>
              </div>
              <div>
                <label className="mb-1 block font-body text-xs font-medium text-ink/60">Bullet points (one per line)</label>
                <textarea rows={5} className={areaCls} value={proj.bullets} onChange={(e) => setProj(i, 'bullets', e.target.value)} placeholder="Developed an enterprise workforce platform...&#10;Implemented RBAC, JWT authentication..." />
              </div>
              <button type="button" onClick={() => removeProj(i)} className="font-body text-xs text-red-500 hover:text-red-700">Remove</button>
            </div>
          ))}
        </div>

        {/* Additional Projects */}
        <div className={secCls}>
          <div className="flex items-center justify-between">
            <p className="font-display text-lg font-semibold text-ink">Additional Project Experience</p>
            <Button type="button" variant="secondary" onClick={addAddlProj}>+ Add Project</Button>
          </div>
          {(form.additionalProjects || []).map((proj, i) => (
            <div key={i} className={itemCls}>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-body text-xs font-medium text-ink/60">Project name</label>
                  <input className={inputCls} value={proj.name} onChange={(e) => setAddlProj(i, 'name', e.target.value)} />
                </div>
                <div>
                  <label className="mb-1 block font-body text-xs font-medium text-ink/60">Tech stack</label>
                  <input className={inputCls} value={proj.stack} onChange={(e) => setAddlProj(i, 'stack', e.target.value)} />
                </div>
              </div>
              <div>
                <label className="mb-1 block font-body text-xs font-medium text-ink/60">Bullet points (one per line)</label>
                <textarea rows={4} className={areaCls} value={proj.bullets} onChange={(e) => setAddlProj(i, 'bullets', e.target.value)} />
              </div>
              <button type="button" onClick={() => removeAddlProj(i)} className="font-body text-xs text-red-500 hover:text-red-700">Remove</button>
            </div>
          ))}
        </div>

        {/* Education */}
        <div className={secCls}>
          <div className="flex items-center justify-between">
            <p className="font-display text-lg font-semibold text-ink">Education</p>
            <Button type="button" variant="secondary" onClick={addEdu}>+ Add</Button>
          </div>
          {(form.education || []).map((edu, i) => (
            <div key={i} className={itemCls}>
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block font-body text-xs font-medium text-ink/60">Degree</label>
                  <input className={inputCls} value={edu.degree} onChange={(e) => setEdu(i, 'degree', e.target.value)} placeholder="MCA" />
                </div>
                <div>
                  <label className="mb-1 block font-body text-xs font-medium text-ink/60">Institution</label>
                  <input className={inputCls} value={edu.institution} onChange={(e) => setEdu(i, 'institution', e.target.value)} placeholder="Mewar University" />
                </div>
                <div>
                  <label className="mb-1 block font-body text-xs font-medium text-ink/60">Period</label>
                  <input className={inputCls} value={edu.period} onChange={(e) => setEdu(i, 'period', e.target.value)} placeholder="2023 – 2025" />
                </div>
              </div>
              <button type="button" onClick={() => removeEdu(i)} className="font-body text-xs text-red-500 hover:text-red-700">Remove</button>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className={secCls}>
          <div className="flex items-center justify-between">
            <p className="font-display text-lg font-semibold text-ink">Certifications</p>
            <Button type="button" variant="secondary" onClick={addCert}>+ Add</Button>
          </div>
          {(form.certifications || []).map((cert, i) => (
            <div key={i} className={itemCls}>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-body text-xs font-medium text-ink/60">Certification name</label>
                  <input className={inputCls} value={cert.name} onChange={(e) => setCert(i, 'name', e.target.value)} placeholder="UI/UX Design" />
                </div>
                <div>
                  <label className="mb-1 block font-body text-xs font-medium text-ink/60">Issuer</label>
                  <input className={inputCls} value={cert.issuer} onChange={(e) => setCert(i, 'issuer', e.target.value)} placeholder="Great Learning" />
                </div>
              </div>
              <button type="button" onClick={() => removeCert(i)} className="font-body text-xs text-red-500 hover:text-red-700">Remove</button>
            </div>
          ))}
        </div>

        {/* Deployment notes */}
        <div className={secCls}>
          <p className="font-display text-lg font-semibold text-ink">Production & Deployment Notes</p>
          <p className="font-body text-xs text-ink/50">Free-text — describe your deployment, integration, and production support experience.</p>
          <textarea rows={6} className={areaCls} value={form.deploymentNotes} onChange={(e) => set('deploymentNotes', e.target.value)} placeholder="Google Play Store: Android production builds...&#10;Web Deployment: cPanel, hPanel, FTP/SFTP..." />
        </div>

        {/* UX Strengths */}
        <div className={secCls}>
          <p className="font-display text-lg font-semibold text-ink">Product & UX Strengths</p>
          <p className="font-body text-xs text-ink/50">Comma-separated list of skills/tools.</p>
          <input className={inputCls} value={form.uxStrengths} onChange={(e) => set('uxStrengths', e.target.value)} placeholder="Figma, Adobe XD, Wireframing, Prototyping, Design Systems..." />
        </div>

        <div className="flex items-center gap-4">
          <Button type="submit">Save resume</Button>
          {saved && <span className="font-body text-sm text-moss">Saved ✓</span>}
          <a href="/resume" target="_blank" className="font-body text-sm text-ink/50 hover:text-brass underline">Preview →</a>
        </div>
      </form>
    </div>
  )
}
