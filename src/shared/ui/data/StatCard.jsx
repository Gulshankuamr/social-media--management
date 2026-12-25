import { FiTrendingDown, FiTrendingUp } from 'react-icons/fi'

export function StatCard({ label, value, icon: Icon, trend, positive = true, className = '' }) {
  return (
    <div className={`card flex items-start justify-between gap-3 ${className}`}>
      <div className="min-w-0">
        <p className="text-xs font-medium text-muted">{label}</p>
        <p className="mt-1 text-2xl font-bold tracking-tight text-text">{value}</p>
        {trend && (
          <p className={`mt-1.5 inline-flex items-center gap-1 text-xs font-semibold ${positive ? 'text-success-fg' : 'text-danger'}`}>
            {positive ? <FiTrendingUp className="size-3.5" aria-hidden="true" /> : <FiTrendingDown className="size-3.5" aria-hidden="true" />}
            {trend}
          </p>
        )}
      </div>
      {Icon && (
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary/20 text-secondary dark:text-primary">
          <Icon className="size-5" aria-hidden="true" />
        </span>
      )}
    </div>
  )
}
