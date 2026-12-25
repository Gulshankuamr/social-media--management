const VARIANT = {
  primary: 'bg-primary/25 text-text',
  secondary: 'bg-secondary/20 text-secondary dark:text-primary',
  success: 'bg-success-soft text-success-fg',
  warning: 'bg-warning-soft text-warning-fg',
  danger: 'bg-danger-soft text-danger',
  info: 'bg-info-soft text-info-fg',
  neutral: 'bg-neutral-soft text-muted',
}

const SIZE = {
  sm: 'px-2 py-0.5 text-[11px]',
  md: 'px-3 py-1 text-xs',
  lg: 'px-3.5 py-1.5 text-sm',
}

export function Badge({ variant = 'neutral', size = 'md', dot = false, className = '', children }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full font-semibold ${SIZE[size] || SIZE.md} ${VARIANT[variant] || VARIANT.neutral} ${className}`}>
      {dot && <i className="size-1.5 rounded-full bg-current" aria-hidden="true" />}
      {children}
    </span>
  )
}
