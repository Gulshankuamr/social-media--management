import { motion } from 'motion/react'
import {
  FiEye, FiEdit, FiTrash2, FiRefreshCw, FiCheck, FiX, FiPlus, FiPower,
  FiPauseCircle, FiPlayCircle, FiLoader,
} from 'react-icons/fi'
import { Button } from './Button'

const ACTIONS = {
  view: ['outline', FiEye, 'View'],
  edit: ['info', FiEdit, 'Edit'],
  add: ['info', FiPlus, 'Add'],
  update: ['primary', FiRefreshCw, 'Update'],
  delete: ['danger', FiTrash2, 'Delete'],
  deactivate: ['danger', FiPower, 'Deactivate'],
  approve: ['primary', FiCheck, 'Approve'],
  reject: ['danger', FiX, 'Reject'],
  suspend: ['warning', FiPauseCircle, 'Suspend'],
  reactivate: ['primary', FiPlayCircle, 'Reactivate'],
}

/* Custom soft/outline classes matching the project theme tokens */
const CUSTOM_ACTION_CLASS = {
  approve: 'bg-linear-to-br from-mint2 to-mint text-primary-fg shadow-sm hover:brightness-105',
  reactivate: 'bg-linear-to-br from-mint2 to-mint text-primary-fg shadow-sm hover:brightness-105',
  reject: 'border border-danger/45 bg-danger-soft text-danger shadow-none hover:bg-danger/20',
  suspend: 'border border-warning/50 bg-warning-soft text-warning-fg shadow-none hover:bg-warning/25',
  view: 'border border-border bg-surface text-text shadow-none hover:bg-primary/15',
  edit: 'border border-border bg-surface text-text shadow-none hover:bg-primary/15',
}

/* <ActionButton action="edit" />  withLabel shows text too */
export function ActionButton({
  action,
  withLabel = false,
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
  children,
  ...props
}) {
  const [variant, Icon, label] = ACTIONS[action] || ACTIONS.view
  const customClass = CUSTOM_ACTION_CLASS[action]

  if (customClass) {
    const isDisabled = disabled || loading
    const heightClass = size === 'sm' ? 'h-9 text-xs' : size === 'lg' ? 'h-11 text-sm' : 'h-9 text-sm'
    const widthClass = withLabel ? 'px-3.5 gap-1.5' : 'w-9 px-0'
    return (
      <motion.button
        whileHover={isDisabled ? undefined : { y: -1 }}
        whileTap={isDisabled ? undefined : { scale: 0.96 }}
        type="button"
        disabled={isDisabled}
        title={label}
        aria-label={label}
        aria-busy={loading || undefined}
        className={`inline-flex shrink-0 cursor-pointer items-center justify-center rounded-xl font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring disabled:cursor-not-allowed disabled:opacity-50 ${heightClass} ${widthClass} ${customClass} ${className}`}
        {...props}
      >
        {loading ? <FiLoader className="size-4 animate-spin" aria-hidden="true" /> : <Icon className="size-4 shrink-0" aria-hidden="true" />}
        {withLabel && <span>{children ?? label}</span>}
      </motion.button>
    )
  }

  const sizeClass = size === 'sm' ? '!h-9 !rounded-xl' : size === 'lg' ? '!h-11 !rounded-xl' : '!h-10 !rounded-xl'
  const widthClass = withLabel ? (size === 'sm' ? '!px-3.5' : '!px-4') : '!w-9 !px-0'
  return (
    <Button
      variant={variant}
      size={size}
      icon={Icon}
      loading={loading}
      disabled={disabled}
      title={label}
      aria-label={label}
      className={`${sizeClass} ${widthClass} ${className}`}
      {...props}
    >
      {withLabel && (children ?? label)}
    </Button>
  )
}

/* Convenient group: <ActionButtons onView={...} onEdit={...} onDelete={...} onApprove={...} onReject={...} /> */
export function ActionButtons({
  onView,
  onEdit,
  onDelete,
  onApprove,
  onReject,
  onSuspend,
  onReactivate,
  withLabel = false,
  size = 'sm',
  disabled = false,
  className = '',
}) {
  const entries = [
    ['approve', onApprove],
    ['reject', onReject],
    ['suspend', onSuspend],
    ['reactivate', onReactivate],
    ['view', onView],
    ['edit', onEdit],
    ['delete', onDelete],
  ].filter(([, fn]) => typeof fn === 'function')

  return (
    <div className={`inline-flex flex-wrap items-center gap-1.5 ${className}`}>
      {entries.map(([action, fn]) => (
        <ActionButton key={action} action={action} size={size} withLabel={withLabel} disabled={disabled} onClick={fn} />
      ))}
    </div>
  )
}
