import { Button } from '../actions/Button'
import { Modal } from './Modal'

export function ConfirmDialog({
  open,
  title = 'Are you sure?',
  message = 'Please confirm to continue.',
  confirmLabel = 'Delete',
  cancelLabel = 'Cancel',
  variant = 'danger',
  loading = false,
  onClose,
  onConfirm,
}) {
  return (
    <Modal open={open} size="sm" title={title} onClose={onClose}>
      <p className="mb-5 text-sm text-muted">{message}</p>
      <div className="grid grid-cols-2 gap-3">
        <Button variant="ghost" disabled={loading} onClick={onClose}>
          {cancelLabel}
        </Button>
        <Button variant={variant} loading={loading} onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  )
}

/* Backward-compatible alias */
export const ConfirmModal = ConfirmDialog
