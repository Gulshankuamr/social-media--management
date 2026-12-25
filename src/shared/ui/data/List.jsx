export function List({ items = [], renderItem, emptyMessage = 'No items yet.', className = '' }) {
  if (!items.length) {
    return <p className={`rounded-2xl border border-border bg-surface p-5 text-center text-sm text-muted ${className}`}>{emptyMessage}</p>
  }
  return (
    <ul className={`divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface ${className}`}>
      {items.map((item, idx) => (
        <li key={item.id ?? idx} className="px-4 py-3 transition hover:bg-primary/10">
          {renderItem ? (
            renderItem(item, idx)
          ) : (
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-text">{item.title}</p>
                {item.subtitle && <p className="truncate text-xs text-muted">{item.subtitle}</p>}
              </div>
              {item.trailing && <div className="shrink-0">{item.trailing}</div>}
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}
