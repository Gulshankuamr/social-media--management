import { FiAlertTriangle, FiRefreshCw } from 'react-icons/fi'
import { Button } from '../actions/Button'

export function ErrorState({ title = 'Could not load', description = 'Something went wrong. Please try again.', onRetry, retryLabel = 'Try again', className = '' }) {
  return (
    <div role="alert" className={`card flex flex-col items-center justify-center border-danger/30 py-10 text-center ${className}`}>
      <span className="mb-3 grid size-12 place-items-center rounded-2xl bg-danger-soft text-danger">
        <FiAlertTriangle className="size-6" aria-hidden="true" />
      </span>
      <h3 className="text-base font-semibold text-text">{title}</h3>
      {description && <p className="mt-1 max-w-sm text-sm text-muted">{description}</p>}
      {onRetry && (
        <Button variant="outline" size="sm" icon={FiRefreshCw} onClick={onRetry} className="mt-4">
          {retryLabel}
        </Button>
      )}
    </div>
  )
}
