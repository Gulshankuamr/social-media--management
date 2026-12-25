import { useEffect, useId, useRef, useState } from 'react'
import { FiCheck, FiChevronDown, FiX } from 'react-icons/fi'
import { FormField } from './FormField'

export function MultiSelect({
  label,
  hint,
  error,
  required = false,
  placeholder = 'Select options...',
  options = [],
  value = [],
  onChange,
  disabled = false,
  className = '',
}) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const triggerRef = useRef(null)
  const optionRefs = useRef([])
  const normalized = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o))

  useEffect(() => {
    if (!open) return
    const focusable = () => optionRefs.current.filter((el) => el && !el.disabled)
    const onDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setOpen(false)
        triggerRef.current?.focus()
        return
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault()
        const list = focusable()
        if (!list.length) return
        const idx = list.indexOf(document.activeElement)
        const next = e.key === 'ArrowDown' ? (idx + 1) % list.length : (idx - 1 + list.length) % list.length
        list[next]?.focus()
      }
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const toggle = (val) => {
    if (disabled) return
    const next = value.includes(val) ? value.filter((v) => v !== val) : [...value, val]
    onChange?.(next)
  }

  return (
    <FormField id={id} label={label} hint={hint} error={error} required={required} className={className}>
      <div ref={rootRef} className="relative">
        <button
          ref={triggerRef}
          id={id}
          type="button"
          disabled={disabled}
          aria-expanded={open}
          aria-haspopup="listbox"
          onClick={() => setOpen((o) => !o)}
          className={`field flex min-h-11 cursor-pointer flex-wrap items-center gap-1.5 pr-9 text-left focus-visible:outline-2 focus-visible:outline-focus-ring disabled:cursor-not-allowed disabled:opacity-50 ${error ? '!border-danger' : ''}`}
        >
          {value.length ? (
            value.map((val) => {
              const opt = normalized.find((o) => o.value === val)
              return (
                <span key={val} className="inline-flex items-center gap-1 rounded-full bg-primary/20 px-2.5 py-0.5 text-xs font-semibold text-text">
                  {opt?.label ?? val}
                  {!disabled && (
                    <span
                      role="button"
                      tabIndex={0}
                      aria-label={`Remove ${opt?.label ?? val}`}
                      onClick={(e) => { e.stopPropagation(); toggle(val) }}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); toggle(val) } }}
                      className="cursor-pointer rounded-full p-0.5 hover:bg-primary/30"
                    >
                      <FiX className="size-3" />
                    </span>
                  )}
                </span>
              )
            })
          ) : (
            <span className="text-sm text-muted">{placeholder}</span>
          )}
          <FiChevronDown className={`pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted transition ${open ? 'rotate-180' : ''}`} />
        </button>

        {open && (
          <ul role="listbox" aria-multiselectable="true" className="absolute left-0 right-0 top-full z-30 mt-1.5 max-h-56 overflow-y-auto rounded-2xl border border-border bg-background p-1.5 shadow-xl">
            {normalized.map((opt, idx) => {
              const selected = value.includes(opt.value)
              return (
                <li key={opt.value} role="option" aria-selected={selected}>
                  <button
                    ref={(el) => { optionRefs.current[idx] = el }}
                    type="button"
                    disabled={opt.disabled}
                    onClick={() => toggle(opt.value)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition hover:bg-primary/15 focus-visible:outline-2 focus-visible:outline-focus-ring disabled:cursor-not-allowed disabled:opacity-45 ${selected ? 'bg-primary/15 font-semibold text-text' : 'text-text'}`}
                  >
                    <span>{opt.label}</span>
                    {selected && <FiCheck className="size-4 text-secondary dark:text-primary" />}
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </FormField>
  )
}
