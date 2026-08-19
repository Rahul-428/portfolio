import React, { useRef, useState } from 'react'

const WARN_BYTES = 900 * 1024 // ~900KB — content is stored in localStorage, so warn on large uploads

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

export default function ImageUploadField({ label, hint, value, onChange }) {
  const inputRef = useRef(null)
  const [warning, setWarning] = useState('')
  const isDataUrl = typeof value === 'string' && value.startsWith('data:')

  async function handleFile(e) {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setWarning('Please choose an image file.')
      e.target.value = ''
      return
    }
    const dataUrl = await fileToDataUrl(file)
    setWarning(
      file.size > WARN_BYTES
        ? `This image is ${(file.size / 1024).toFixed(0)}KB. Large images take up local storage space — consider compressing it if you plan to add many.`
        : ''
    )
    onChange(dataUrl)
    e.target.value = ''
  }

  return (
    <div>
      {label && <span className="font-body text-sm font-medium text-ink">{label}</span>}
      <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-start">
        <div className="flex h-24 w-32 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-dashed border-ink/20 bg-ink/[0.02]">
          {value ? (
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            <span className="text-center font-body text-[11px] text-ink/30">No image</span>
          )}
        </div>

        <div className="flex-1 space-y-2">
          <input
            type="text"
            placeholder="Paste an image URL…"
            value={isDataUrl ? '' : value || ''}
            onChange={(e) => {
              setWarning('')
              onChange(e.target.value)
            }}
            className="w-full rounded-lg border border-ink/20 px-3 py-2 font-body text-sm outline-none focus:border-brass"
          />

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="rounded-full border border-ink/20 px-4 py-1.5 font-body text-xs font-medium text-ink hover:border-ink"
            >
              Upload from device
            </button>
            {value && (
              <button
                type="button"
                onClick={() => {
                  onChange('')
                  setWarning('')
                }}
                className="font-body text-xs text-red-500 hover:text-red-700"
              >
                Remove
              </button>
            )}
          </div>

          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFile}
          />

          {isDataUrl && (
            <p className="font-body text-xs text-ink/40">Using an uploaded image from your device.</p>
          )}
          {warning && <p className="font-body text-xs text-amber-600">{warning}</p>}
          {hint && <p className="font-body text-xs text-ink/40">{hint}</p>}
        </div>
      </div>
    </div>
  )
}
