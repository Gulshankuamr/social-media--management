import { useId, useRef, useState } from 'react'
import { FiFile, FiTrash2, FiUploadCloud } from 'react-icons/fi'

const formatBytes = (bytes) => {
  if (!bytes) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${(bytes / Math.pow(k, i)).toFixed(i === 0 ? 0 : 1)} ${sizes[i]}`
}

const matchesAccept = (file, accept) => {
  if (!accept) return true
  const rules = accept.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean)
  const name = file.name.toLowerCase()
  const type = (file.type || '').toLowerCase()
  return rules.some((rule) => {
    if (rule.endsWith('/*')) return type.startsWith(rule.slice(0, -1))
    if (rule.startsWith('.')) return name.endsWith(rule)
    return type === rule
  })
}

export function FileUpload({
  label = 'Upload files',
  hint,
  accept,
  multiple = true,
  maxSizeMB = 10,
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

  const handleFiles = (fileList) => {
    if (disabled) return
    setValidationError('')
    const maxBytes = maxSizeMB * 1024 * 1024
    const valid = []
    const rejected = []

    Array.from(fileList || []).forEach((file) => {
      if (!matchesAccept(file, accept)) {
        rejected.push(`${file.name} (invalid type)`)
      } else if (file.size > maxBytes) {
        rejected.push(`${file.name} (exceeds ${maxSizeMB} MB)`)
      } else {
        valid.push(file)
      }
    })

    if (rejected.length) {
      setValidationError(`Skipped: ${rejected.join(', ')}`)
    }
    if (valid.length) {
      onChange?.(multiple ? [...value, ...valid] : valid.slice(0, 1))
    }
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
        className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition focus-visible:outline-2 focus-visible:outline-focus-ring ${disabled ? 'cursor-not-allowed border-border opacity-50' : dragging ? 'cursor-pointer border-secondary bg-primary/15 dark:border-primary' : 'cursor-pointer border-border bg-surface hover:border-secondary/60 dark:hover:border-primary/60 hover:bg-primary/5'}`}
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
          <FiUploadCloud className="size-5" aria-hidden="true" />
        </span>
        <p className="text-sm font-semibold text-text">Click to upload or drag and drop</p>
        <p className="mt-1 text-xs text-muted">
          {hint || `${accept ? accept.toUpperCase() : 'Any file'} · Max ${maxSizeMB} MB${multiple ? ' · Multiple allowed' : ''}`}
        </p>
      </div>

      {typeof progress === 'number' && progress > 0 && progress <= 100 && (
        <div className="mt-3">
          <div className="mb-1 flex justify-between text-xs text-muted">
            <span>Uploading...</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-soft">
            <div className="h-full rounded-full bg-linear-to-r from-mint2 to-mint transition-all" style={{ width: `${Math.min(100, progress)}%` }} />
          </div>
        </div>
      )}

      {err && <p role="alert" className="mt-2 text-xs font-medium text-danger">{err}</p>}

      {value.length > 0 && (
        <ul className="mt-3 space-y-2">
          {value.map((file, idx) => (
            <li key={`${file.name}-${idx}`} className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface px-3 py-2 text-sm">
              <div className="flex min-w-0 items-center gap-2.5">
                <FiFile className="size-4 shrink-0 text-muted" aria-hidden="true" />
                <span className="truncate font-medium text-text">{file.name}</span>
                <span className="shrink-0 text-xs text-muted">{formatBytes(file.size)}</span>
              </div>
              {!disabled && (
                <button type="button" onClick={() => remove(idx)} aria-label={`Remove ${file.name}`} className="cursor-pointer rounded-lg p-1 text-muted transition hover:bg-danger-soft hover:text-danger">
                  <FiTrash2 className="size-4" />
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
