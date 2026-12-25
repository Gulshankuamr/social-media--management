import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { FiX } from 'react-icons/fi'

const SIZE = {
  sm: 'w-[min(24rem,92vw)]',
  md: 'w-[min(32rem,92vw)]',
  lg: 'w-[min(44rem,94vw)]',
  xl: 'w-[min(56rem,95vw)]',
}

/* Native <dialog>: Esc & focus trap built-in */
export function Modal({
  open,
  title,
  description,
  size = 'md',
  footer,
  onClose,
  closeOnBackdrop = true,
  className = '',
  children,
}) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  if (!open) return null

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (closeOnBackdrop && e.target === ref.current) onClose?.()
      }}
      className={`m-auto rounded-3xl border border-border bg-background p-0 text-text shadow-xl backdrop:bg-black/60 backdrop:backdrop-blur-sm ${SIZE[size] || SIZE.md} ${className}`}
    >
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="p-6">
        {(title || onClose) && (
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              {title && <h2 className="text-xl font-bold text-text">{title}</h2>}
              {description && <p className="mt-0.5 text-sm text-muted">{description}</p>}
            </div>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="cursor-pointer rounded-full p-1 text-muted transition hover:bg-primary/15 hover:text-text focus-visible:outline-2 focus-visible:outline-focus-ring"
              >
                <FiX className="size-5" />
              </button>
            )}
          </div>
        )}
        <div>{children}</div>
        {footer && <div className="mt-5 flex flex-wrap justify-end gap-2.5 border-t border-border pt-4">{footer}</div>}
      </motion.div>
    </dialog>
  )
}
