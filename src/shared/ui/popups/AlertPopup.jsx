import { FiAlertCircle, FiAlertTriangle, FiCheckCircle, FiInfo, FiX } from 'react-icons/fi'

const STYLE = {
  success: { box: 'border-success/35 bg-success-soft text-success-fg', icon: FiCheckCircle },
  error: { box: 'border-danger/35 bg-danger-soft text-danger', icon: FiAlertCircle },
  warning: { box: 'border-warning/35 bg-warning-soft text-warning-fg', icon: FiAlertTriangle },
  info: { box: 'border-info/35 bg-info-soft text-info-fg', icon: FiInfo },
}

export function AlertPopup({ variant = 'info', title, message, onClose, className = '', children }) {
  const { box, icon: Icon } = STYLE[variant] || STYLE.info
  return (
    <div role="alert" className={`flex items-start gap-3 rounded-2xl border p-4 text-sm ${box} ${className}`}>
      <Icon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        {title && <p className="font-semibold">{title}</p>}
        {message && <p className={title ? 'mt-0.5 opacity-90' : ''}>{message}</p>}
        {children}
      </div>
      {onClose && (
        <button type="button" onClick={onClose} aria-label="Dismiss alert" className="shrink-0 cursor-pointer rounded-full p-1 opacity-75 transition hover:opacity-100">
          <FiX className="size-4" />
        </button>
      )}
    </div>
  )
}
