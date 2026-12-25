import { useId } from 'react'
import { FiChevronDown } from 'react-icons/fi'
import { FormField } from './FormField'

const SIZE = {
  sm: '!min-h-9 !py-1.5 !text-xs',
  md: '',
  lg: '!min-h-12 !py-3 !text-base',
}

export function Select({
  label,
  hint,
  error,
  required = false,
  placeholder,
  options = [],
  size = 'md',
  className = '',
  containerClassName = '',
  id: idProp,
  ...props
}) {
  const autoId = useId()
  const id = idProp || autoId
  const normalized = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o))

  const control = (
    <div className="relative">
      <select
        id={id}
        aria-invalid={!!error}
        required={required}
        className={`field cursor-pointer appearance-none pr-9 focus:outline-2 focus:outline-focus-ring aria-invalid:!border-danger disabled:cursor-not-allowed disabled:opacity-50 ${SIZE[size] || ''} ${className}`}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {normalized.map((opt) => (
          <option key={opt.value} value={opt.value} disabled={opt.disabled}>
            {opt.label}
          </option>
        ))}
      </select>
      <FiChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
    </div>
  )

  if (!label && !hint && !error) return control

  return (
    <FormField id={id} label={label} hint={hint} error={error} required={required} className={containerClassName}>
      {control}
    </FormField>
  )
}
