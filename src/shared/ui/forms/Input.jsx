import { useId } from 'react'
import { FormField } from './FormField'

const SIZE = {
  sm: '!min-h-9 !py-1.5 !text-xs',
  md: '',
  lg: '!min-h-12 !py-3 !text-base',
}

export function Input({
  label,
  hint,
  error,
  required = false,
  size = 'md',
  as: Tag = 'input',
  leftIcon: LeftIcon,
  rightElement,
  className = '',
  containerClassName = '',
  id: idProp,
  ...props
}) {
  const autoId = useId()
  const id = idProp || autoId
  const hasAdornment = Boolean(LeftIcon || rightElement)

  const control = hasAdornment ? (
    <div className={`field flex items-center gap-2 focus-within:outline-2 focus-within:outline-focus-ring ${error ? '!border-danger' : ''} ${SIZE[size] || ''} ${props.disabled ? 'opacity-50' : ''} ${className}`}>
      {LeftIcon && <LeftIcon className="size-4 shrink-0 text-muted" aria-hidden="true" />}
      <Tag id={id} aria-invalid={!!error} required={required} className="w-full min-w-0 bg-transparent text-text outline-none placeholder:text-muted disabled:cursor-not-allowed" {...props} />
      {rightElement}
    </div>
  ) : (
    <Tag
      id={id}
      aria-invalid={!!error}
      required={required}
      className={`field focus:outline-2 focus:outline-focus-ring aria-invalid:!border-danger disabled:cursor-not-allowed disabled:opacity-50 ${SIZE[size] || ''} ${className}`}
      {...props}
    />
  )

  if (!label && !hint && !error) return control

  return (
    <FormField id={id} label={label} hint={hint} error={error} required={required} className={containerClassName}>
      {control}
    </FormField>
  )
}
