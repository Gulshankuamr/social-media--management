import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { FiImage, FiX } from 'react-icons/fi'

export function ImageUpload({
  label = 'Upload images',
  hint,
  accept = 'image/png,image/jpeg,image/webp,image/gif',
  multiple = true,
  maxSizeMB = 5,
  value = [],
  onChange,
  progress,
  error: externalError,
  disabled = false,
  className = '',
}) {
  const id = useId()
  const inputRef = useRef(null)
  const [dragging, setDragging] = useState(false)
  const [validationError, setValidationError] = useState('')

  const previews = useMemo(
    () =>
      value.map((item) => {
        if (typeof item === 'string') return { key: item, src: item, name: item.split('/').pop() || 'Image', isBlob: false }
        return { key: `${item.name}-${item.size}-${item.lastModified}`, src: URL.createObjectURL(item), name: item.name, isBlob: true }
      }),
    [value],
  )

  useEffect(() => {
    return () => {
      previews.forEach((p) => { if (p.isBlob) URL.revokeObjectURL(p.src) })
    }
  }, [previews])

  const handleFiles = (fileList) => {
    if (disabled) return
    setValidationError('')
    const maxBytes = maxSizeMB * 1024 * 1024
    const valid = []
    const rejected = []

    Array.from(fileList || []).forEach((file) => {
      if (!file.type.startsWith('image/')) {
        rejected.push(`${file.name} (not an image)`)
      } else if (file.size > maxBytes) {
        rejected.push(`${file.name} (exceeds ${maxSizeMB} MB)`)
      } else {
        valid.push(file)
      }
    })

    if (rejected.length) setValidationError(`Skipped: ${rejected.join(', ')}`)
    if (valid.length) onChange?.(multiple ? [...value, ...valid] : valid.slice(0, 1))
  }

  const remove = (idx) => {
    if (disabled) return
    onChange?.(value.filter((_, i) => i !== idx))
  }

  const err = externalError || validationError

  return (
    <div className={className}>
      {label && <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-text">{label}</label>}
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled}
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(e) => {
          if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault()
            inputRef.current?.click()
          }
        }}
        onDragOver={(e) => { e.preventDefault(); if (!disabled) setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          handleFiles(e.dataTransfer.files)
        }}
        className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-5 text-center transition focus-visible:outline-2 focus-visible:outline-focus-ring ${disabled ? 'cursor-not-allowed border-border opacity-50' : dragging ? 'cursor-pointer border-secondary bg-primary/15 dark:border-primary' : 'cursor-pointer border-border bg-surface hover:border-secondary/60 dark:hover:border-primary/60 hover:bg-primary/5'}`}
      >
        <input
          id={id}
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          className="hidden"
          onChange={(e) => {
            handleFiles(e.target.files)
            e.target.value = ''
          }}
        />
        <span className="mb-2 grid size-11 place-items-center rounded-full bg-primary/15 text-secondary dark:text-primary">
          <FiImage className="size-5" aria-hidden="true" />
        </span>
        <p className="text-sm font-semibold text-text">Drop images here or click to browse</p>
        <p className="mt-1 text-xs text-muted">{hint || `PNG, JPG, WebP, GIF · Max ${maxSizeMB} MB`}</p>
      </div>

      {typeof progress === 'number' && progress > 0 && progress <= 100 && (
        <div className="mt-3">
          <div className="mb-1 flex justify-between text-xs text-muted">
            <span>Uploading images...</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-soft">
            <div className="h-full rounded-full bg-linear-to-r from-mint2 to-mint transition-all" style={{ width: `${Math.min(100, progress)}%` }} />
          </div>
        </div>
      )}

      {err && <p role="alert" className="mt-2 text-xs font-medium text-danger">{err}</p>}

      {previews.length > 0 && (
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {previews.map((img, idx) => (
            <div key={img.key} className="group relative aspect-square overflow-hidden rounded-2xl border border-border bg-surface">
              <img src={img.src} alt={img.name} className="size-full object-cover" />
              {!disabled && (
                <button
                  type="button"
                  onClick={() => remove(idx)}
                  aria-label={`Remove ${img.name}`}
                  className="absolute right-2 top-2 grid size-7 cursor-pointer place-items-center rounded-full bg-danger text-danger-fg shadow-md transition hover:scale-105"
                >
                  <FiX className="size-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
