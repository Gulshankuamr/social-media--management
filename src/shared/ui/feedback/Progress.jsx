const VARIANT = {
  primary: 'bg-linear-to-r from-mint2 to-mint',
  secondary: 'bg-secondary',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
  info: 'bg-info',
}

export function Progress({ value = 0, max = 100, label, showValue = false, variant = 'primary', size = 'md', className = '' }) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))
  const height = size === 'sm' ? 'h-1.5' : size === 'lg' ? 'h-3' : 'h-2'

  return (
    <div className={className}>
      {(label || showValue) && (
        <div className="mb-1 flex items-center justify-between text-xs font-medium text-muted">
          <span>{label}</span>
          {showValue && <span>{Math.round(pct)}%</span>}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        className={`w-full overflow-hidden rounded-full bg-neutral-soft ${height}`}
      >
        <div
          className={`h-full rounded-full transition-all duration-300 ${VARIANT[variant] || VARIANT.primary}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
