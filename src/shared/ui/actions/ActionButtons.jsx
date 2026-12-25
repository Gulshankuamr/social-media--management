import { FiEye, FiEdit, FiTrash2, FiRefreshCw, FiCheck, FiX, FiPlus, FiPower } from 'react-icons/fi'
import { Button } from './Button'

const ACTIONS = {
  view: ['outline', FiEye, 'View'],
  edit: ['info', FiEdit, 'Edit'],
  add: ['info', FiPlus, 'Add'],
  update: ['primary', FiRefreshCw, 'Update'],
  delete: ['danger', FiTrash2, 'Delete'],
  deactivate: ['danger', FiPower, 'Deactivate'],
  approve: ['success', FiCheck, 'Approve'],
  reject: ['danger', FiX, 'Reject'],
}

/* <ActionButton action="edit" />  withLabel shows text too */
export function ActionButton({ action, withLabel = false, size = 'md', className = '', children, ...props }) {
  const [variant, icon, label] = ACTIONS[action] || ACTIONS.view
  const sizeClass = size === 'sm' ? '!h-8 !rounded-lg' : size === 'lg' ? '!h-11 !rounded-xl' : '!h-10 !rounded-xl'
  const widthClass = withLabel ? (size === 'sm' ? '!px-3' : '!px-4') : size === 'sm' ? '!w-8 !px-0' : size === 'lg' ? '!w-11 !px-0' : '!w-11 !px-0'
  return (
    <Button
      variant={variant}
      size={size}
      icon={icon}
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
  withLabel = false,
  size = 'sm',
  disabled = false,
  className = '',
}) {
  const entries = [
    ['view', onView],
    ['edit', onEdit],
    ['approve', onApprove],
    ['reject', onReject],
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
