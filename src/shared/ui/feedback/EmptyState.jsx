import { FiInbox } from 'react-icons/fi'

export function EmptyState({ icon: Icon = FiInbox, title = 'Nothing here yet', description, action, className = '' }) {
  return (
    <div className={`card flex flex-col items-center justify-center py-10 text-center ${className}`}>
      <span className="mb-3 grid size-12 place-items-center rounded-2xl bg-primary/15 text-secondary dark:text-primary">
        <Icon className="size-6" aria-hidden="true" />
      </span>
      <h3 className="text-base font-semibold text-text">{title}</h3>
      {description && <p className="mt-1 max-w-sm text-sm text-muted">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
