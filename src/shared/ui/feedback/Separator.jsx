export function Separator({ label, orientation = 'horizontal', className = '' }) {
  if (orientation === 'vertical') {
    return <span role="separator" aria-orientation="vertical" className={`inline-block h-5 w-px bg-border ${className}`} />
  }
  if (label) {
    return (
      <div role="separator" className={`flex items-center gap-3 text-xs font-medium text-muted ${className}`}>
        <span className="h-px flex-1 bg-border" />
        <span>{label}</span>
        <span className="h-px flex-1 bg-border" />
      </div>
    )
  }
  return <hr className={`border-0 border-t border-border ${className}`} />
}
