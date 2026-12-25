/* Filter tabs or role selector */
export function Chips({ options = [], value, onChange, disabled = false, className = '' }) {
  return (
    <div className={`flex flex-wrap gap-1 rounded-3xl border border-border bg-surface p-1 ${disabled ? 'opacity-50' : ''} ${className}`}>
      {options.map((o) => {
        const val = typeof o === 'string' ? o : o.value
        const label = typeof o === 'string' ? o : o.label
        const active = val === value
        return (
          <button
            type="button"
            key={val}
            disabled={disabled}
            aria-pressed={active}
            onClick={() => onChange?.(val)}
            className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold capitalize transition focus-visible:outline-2 focus-visible:outline-focus-ring disabled:cursor-not-allowed ${active ? 'bg-linear-to-br from-mint2 to-mint text-primary-fg shadow-sm' : 'text-muted hover:text-text'}`}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}
