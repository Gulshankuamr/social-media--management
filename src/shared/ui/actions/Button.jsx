import { motion } from 'motion/react'
import { FiLoader } from 'react-icons/fi'

const VARIANT = {
  primary: 'bg-linear-to-br from-mint2 to-mint text-primary-fg shadow-lg shadow-primary/25',
  secondary: 'bg-secondary text-secondary-fg shadow-md shadow-secondary/25 hover:brightness-110',
  ghost: 'bg-surface border border-border text-text hover:bg-primary/15',
  info: 'bg-linear-to-br from-secondary to-[color-mix(in_srgb,var(--secondary),#000_30%)] text-secondary-fg shadow-lg shadow-secondary/30',
  success: 'bg-linear-to-br from-mint2 to-mint text-primary-fg shadow-lg shadow-primary/25',
  warning: 'bg-warning text-primary-fg shadow-md shadow-warning/25 hover:brightness-105',
  danger: 'bg-linear-to-br from-danger to-danger-strong text-danger-fg shadow-lg shadow-danger/30',
  outline: 'border border-secondary text-secondary dark:border-primary dark:text-primary hover:bg-primary/15',
}

const SIZE = {
  sm: 'h-9 px-3.5 text-xs gap-1.5',
  md: 'h-11 px-5 text-sm gap-2',
  lg: 'h-12 px-6 text-base gap-2.5',
}

export function Button({
  variant = 'primary',
  size = 'md',
  icon: Icon,
  loading = false,
  disabled = false,
  className = '',
  type = 'button',
  children,
  ...props
}) {
  const isDisabled = disabled || loading
  return (
    <motion.button
      whileHover={isDisabled ? undefined : { y: -2 }}
      whileTap={isDisabled ? undefined : { scale: 0.96 }}
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={`inline-flex cursor-pointer items-center justify-center rounded-full font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring disabled:cursor-not-allowed disabled:opacity-50 ${SIZE[size] || SIZE.md} ${VARIANT[variant] || VARIANT.primary} ${className}`}
      {...props}
    >
      {loading ? <FiLoader className="size-4 animate-spin" aria-hidden="true" /> : Icon ? <Icon className="size-4 shrink-0" aria-hidden="true" /> : null}
      {children}
    </motion.button>
  )
}
