import toast from 'react-hot-toast'
import { FiAlertTriangle, FiInfo } from 'react-icons/fi'

export const notify = {
  success: (message, options) => toast.success(message, options),
  error: (message, options) => toast.error(message, options),
  loading: (message, options) => toast.loading(message, options),
  info: (message, options) =>
    toast(message, {
      icon: <FiInfo className="size-4 text-info" />,
      ...options,
    }),
  warning: (message, options) =>
    toast(message, {
      icon: <FiAlertTriangle className="size-4 text-warning" />,
      ...options,
    }),
  dismiss: (id) => toast.dismiss(id),
}
