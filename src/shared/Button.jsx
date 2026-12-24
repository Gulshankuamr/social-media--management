import { motion } from 'motion/react'
import { FiEye, FiEdit, FiTrash2, FiRefreshCw, FiCheck, FiX, FiPlus, FiPower } from 'react-icons/fi'
const VARIANT = {
  primary: 'bg-linear-to-br from-mint2 to-mint text-forest shadow-lg shadow-mint/25',
  ghost: 'bg-glass border border-line',
  info: 'bg-linear-to-br from-(--hue) to-[color-mix(in_srgb,var(--hue),#000_30%)] text-white shadow-lg shadow-(color:--hue)/30',
  success: 'bg-linear-to-br from-mint2 to-mint text-forest shadow-lg shadow-mint/25',
  danger: 'bg-linear-to-br from-rose-500 to-rose-700 text-white shadow-lg shadow-rose-500/30',
  outline: 'border border-(--hue) text-(--hue) dark:border-mint dark:text-mint hover:bg-mint/15',
}
export function Button({ variant = 'primary', icon: Icon, className = '', type = 'button', children, ...props }) {
  return (
    <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.95 }} type={type} className={`inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold disabled:opacity-50 ${VARIANT[variant]} ${className}`} {...props}>
      {Icon && <Icon className="size-4" />}{children}
    </motion.button>
  )
}
const ACTIONS = {
  view: ['outline', FiEye, 'View'], edit: ['info', FiEdit, 'Edit'], add: ['info', FiPlus, 'Add'],
  update: ['primary', FiRefreshCw, 'Update'], delete: ['danger', FiTrash2, 'Delete'], deactivate: ['danger', FiPower, 'Deactivate'],
  approve: ['success', FiCheck, 'Approve'], reject: ['danger', FiX, 'Reject'],
}
/* <ActionButton action="edit" />  withLabel se text bhi dikhega */
export function ActionButton({ action, withLabel, ...props }) {
  const [variant, icon, label] = ACTIONS[action]
  return <Button variant={variant} icon={icon} title={label} aria-label={label} className={`!h-10 !rounded-xl ${withLabel ? '!px-4' : '!w-11 !px-0'}`} {...props}>{withLabel && (props.children ?? label)}</Button>
}
