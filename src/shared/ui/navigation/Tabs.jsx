export function Tabs({ items = [], value, onChange, className = '' }) {
  return (
    <div role="tablist" className={`flex flex-wrap gap-1 border-b border-border ${className}`}>
      {items.map((item) => {
        const val = typeof item === 'string' ? item : item.value
        const label = typeof item === 'string' ? item : item.label
        const Icon = typeof item === 'object' ? item.icon : null
        const active = val === value
        return (
          <button
            key={val}
            type="button"
            role="tab"
            aria-selected={active}
            disabled={typeof item === 'object' && item.disabled}
            onClick={() => onChange?.(val)}
            className={`relative inline-flex cursor-pointer items-center gap-2 px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-focus-ring disabled:cursor-not-allowed disabled:opacity-45 ${active ? 'text-secondary dark:text-primary' : 'text-muted hover:text-text'}`}
          >
            {Icon && <Icon className="size-4" aria-hidden="true" />}
            <span>{label}</span>
            {active && <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-secondary dark:bg-primary" />}
          </button>
        )
      })}
    </div>
  )
}
