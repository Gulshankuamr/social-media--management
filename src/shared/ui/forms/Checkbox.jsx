import { useId } from 'react'
import { FiCheck } from 'react-icons/fi'

export function Checkbox({ label, description, error, checked, onChange, disabled = false, className = '', ...props }) {
  const id = useId()
  return (
    <div className={className}>
      <label htmlFor={id} className={`inline-flex items-start gap-2.5 ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}>
        <span className="relative mt-0.5 grid size-5 shrink-0 place-items-center">
          <input
            id={id}
            type="checkbox"
            checked={checked}
            onChange={onChange}
            disabled={disabled}
            aria-invalid={!!error}
            className="peer size-5 cursor-pointer appearance-none rounded-md border border-border bg-surface transition checked:border-primary checked:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring disabled:cursor-not-allowed"
            {...props}
          />
          <FiCheck className="pointer-events-none size-3.5 text-primary-fg opacity-0 transition peer-checked:opacity-100" aria-hidden="true" />
        </span>
        {(label || description) && (
          <span className="text-sm leading-tight">
            {label && <span className="block font-medium text-text">{label}</span>}
            {description && <span className="mt-0.5 block text-xs text-muted">{description}</span>}
          </span>
        )}
      </label>
      {error && <p role="alert" className="mt-1 text-xs font-medium text-danger">{error}</p>}
    </div>
  )
}
