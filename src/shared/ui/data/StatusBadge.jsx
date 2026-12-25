import { STATUS_STYLE } from '@/constants'

export function StatusBadge({ status, label, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold capitalize ${STATUS_STYLE[status] || 'bg-neutral-soft text-muted'} ${className}`}>
      <i className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {label ? `${label}: ${status}` : status}
    </span>
  )
}
