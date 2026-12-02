import React, { useRef } from 'react'
import ImageUploadField from './ImageUploadField.jsx'

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

export default function GalleryUploadField({ label, hint, images, onChange }) {
  const multiInputRef = useRef(null)

  function updateAt(index, url) {
    const next = [...images]
    next[index] = url
    onChange(next)
  }

  function removeAt(index) {
    onChange(images.filter((_, i) => i !== index))
  }

  function addUrlSlot() {
    onChange([...images, ''])
  }

  async function handleMultiFiles(e) {
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return
    const dataUrls = await Promise.all(files.map(fileToDataUrl))
    onChange([...images, ...dataUrls])
    e.target.value = ''
  }

  return (
    <div>
      {label && <span className="font-body text-sm font-medium text-ink">{label}</span>}
      <div className="mt-2 space-y-3">
        {images.map((img, i) => (
          <div key={i} className="flex items-start gap-3 rounded-lg border border-ink/10 p-3">
            <div className="flex-1">
              <ImageUploadField value={img} onChange={(val) => updateAt(i, val)} />
            </div>
            <button
              type="button"
              onClick={() => removeAt(i)}
              className="mt-1 shrink-0 font-body text-xs text-red-500 hover:text-red-700"
            >
              Remove
            </button>
          </div>
        ))}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={addUrlSlot}
            className="rounded-full border border-ink/20 px-4 py-1.5 font-body text-xs font-medium text-ink hover:border-ink"
          >
            + Add image (URL)
          </button>
          <button
            type="button"
            onClick={() => multiInputRef.current?.click()}
            className="rounded-full border border-ink/20 px-4 py-1.5 font-body text-xs font-medium text-ink hover:border-ink"
          >
            Upload from device (multiple)
          </button>
          <input
            ref={multiInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleMultiFiles}
          />
        </div>
        {hint && <p className="font-body text-xs text-ink/40">{hint}</p>}
      </div>
    </div>
  )
}
