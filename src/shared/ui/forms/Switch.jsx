import { useId } from 'react'

export function Switch({ label, description, checked = false, onChange, disabled = false, className = '' }) {
  const id = useId()
  return (
    <div className={`inline-flex items-center gap-3 ${disabled ? 'opacity-50' : ''} ${className}`}>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange?.(!checked)}
        className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full border border-border transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring disabled:cursor-not-allowed ${checked ? 'border-primary bg-primary' : 'bg-neutral-soft'}`}
      >
        <span className={`block size-5 rounded-full bg-white shadow-sm transition-transform ${checked ? 'translate-x-5' : 'translate-x-0.5'}`} />
      </button>
      {(label || description) && (
        <label htmlFor={id} className={disabled ? 'cursor-not-allowed' : 'cursor-pointer'}>
          {label && <span className="block text-sm font-medium text-text">{label}</span>}
          {description && <span className="block text-xs text-muted">{description}</span>}
        </label>
      )}
    </div>
  )
}
