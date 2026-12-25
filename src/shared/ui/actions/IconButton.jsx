import { motion } from 'motion/react'
import { FiLoader } from 'react-icons/fi'

const VARIANT = {
  primary: 'bg-linear-to-br from-mint2 to-mint text-primary-fg shadow-md shadow-primary/20',
  secondary: 'bg-secondary text-secondary-fg hover:brightness-110',
  ghost: 'border border-border bg-surface text-text hover:bg-primary/15',
  outline: 'border border-secondary text-secondary dark:border-primary dark:text-primary hover:bg-primary/15',
  danger: 'bg-danger-soft text-danger hover:bg-danger hover:text-danger-fg',
  info: 'bg-info-soft text-info-fg hover:bg-info hover:text-secondary-fg',
  success: 'bg-success-soft text-success-fg hover:bg-success hover:text-secondary-fg',
}

const SIZE = {
  sm: 'size-8',
  md: 'size-10',
  lg: 'size-12',
}

export function IconButton({
  icon: Icon,
  label,
  variant = 'ghost',
  size = 'md',
  shape = 'full',
  loading = false,
  disabled = false,
  className = '',
  type = 'button',
  ...props
}) {
  const isDisabled = disabled || loading
  const radius = shape === 'rounded' ? 'rounded-xl' : 'rounded-full'
  return (
    <motion.button
      whileHover={isDisabled ? undefined : { scale: 1.05 }}
      whileTap={isDisabled ? undefined : { scale: 0.94 }}
      type={type}
      disabled={isDisabled}
      title={label}
      aria-label={label}
      aria-busy={loading || undefined}
      className={`inline-grid shrink-0 cursor-pointer place-items-center transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring disabled:cursor-not-allowed disabled:opacity-50 ${radius} ${SIZE[size] || SIZE.md} ${VARIANT[variant] || VARIANT.ghost} ${className}`}
      {...props}
    >
      {loading ? <FiLoader className="size-4 animate-spin" aria-hidden="true" /> : Icon ? <Icon className="size-4" aria-hidden="true" /> : null}
    </motion.button>
  )
}
