import { FiLoader } from 'react-icons/fi'

const SIZE = {
  sm: 'size-4',
  md: 'size-6',
  lg: 'size-9',
}

export function Loader({ size = 'md', label, className = '' }) {
  return (
    <span role="status" aria-live="polite" className={`inline-flex items-center gap-2 text-sm text-muted ${className}`}>
      <FiLoader className={`animate-spin text-secondary dark:text-primary ${SIZE[size] || SIZE.md}`} aria-hidden="true" />
      {label && <span>{label}</span>}
    </span>
  )
}
