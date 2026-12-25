export function SegmentedTabs({ items = [], value, onChange, size = 'md', className = '' }) {
  const pad = size === 'sm' ? 'px-3 py-1.5 text-xs' : size === 'lg' ? 'px-5 py-2.5 text-sm' : 'px-4 py-2 text-sm'
  return (
    <div role="tablist" className={`inline-flex flex-wrap gap-1 rounded-full border border-border bg-surface p-1 ${className}`}>
      {items.map((item) => {
        const val = typeof item === 'string' ? item : item.value
        const label = typeof item === 'string' ? item : item.label
        const active = val === value
        return (
          <button
            key={val}
            type="button"
            role="tab"
            aria-selected={active}
            disabled={typeof item === 'object' && item.disabled}
            onClick={() => onChange?.(val)}
            className={`cursor-pointer rounded-full font-semibold transition focus-visible:outline-2 focus-visible:outline-focus-ring disabled:cursor-not-allowed disabled:opacity-45 ${pad} ${active ? 'bg-linear-to-br from-mint2 to-mint text-primary-fg shadow-sm' : 'text-muted hover:text-text'}`}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}
