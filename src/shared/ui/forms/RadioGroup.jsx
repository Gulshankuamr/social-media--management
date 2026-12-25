import { useId } from 'react'

export function RadioGroup({
  label,
  name: nameProp,
  options = [],
  value,
  onChange,
  error,
  disabled = false,
  direction = 'row',
  className = '',
}) {
  const autoName = useId()
  const name = nameProp || autoName
  const normalized = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o))

  return (
    <fieldset disabled={disabled} className={className}>
      {label && <legend className="mb-2 text-sm font-semibold text-text">{label}</legend>}
      <div className={`flex flex-wrap gap-3 ${direction === 'column' ? 'flex-col' : 'flex-row'}`}>
        {normalized.map((opt) => {
          const checked = value === opt.value
          return (
            <label key={opt.value} className={`inline-flex items-center gap-2 text-sm ${disabled || opt.disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}>
              <span className="relative grid size-5 shrink-0 place-items-center">
                <input
                  type="radio"
                  name={name}
                  value={opt.value}
                  checked={checked}
                  disabled={disabled || opt.disabled}
                  onChange={() => onChange?.(opt.value)}
                  className="peer size-5 cursor-pointer appearance-none rounded-full border border-border bg-surface transition checked:border-secondary dark:checked:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring disabled:cursor-not-allowed"
                />
                <span className="pointer-events-none size-2.5 scale-0 rounded-full bg-secondary transition peer-checked:scale-100 dark:bg-primary" />
              </span>
              <span className="font-medium text-text">{opt.label}</span>
            </label>
          )
        })}
      </div>
      {error && <p role="alert" className="mt-1 text-xs font-medium text-danger">{error}</p>}
    </fieldset>
  )
}
