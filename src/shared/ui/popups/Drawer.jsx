import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { FiX } from 'react-icons/fi'

const SIZE = {
  sm: 'w-[min(20rem,90vw)]',
  md: 'w-[min(26rem,92vw)]',
  lg: 'w-[min(34rem,95vw)]',
}

export function Drawer({ open, title, side = 'right', size = 'md', footer, onClose, children }) {
  const closeBtnRef = useRef(null)
  const prevFocusRef = useRef(null)

  useEffect(() => {
    if (!open) return
    prevFocusRef.current = document.activeElement
    const raf = requestAnimationFrame(() => closeBtnRef.current?.focus())
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose?.()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('keydown', onKey)
      prevFocusRef.current?.focus?.()
    }
  }, [open, onClose])

  const isLeft = side === 'left'

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label={title || 'Drawer'}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
          />
          <motion.aside
            initial={{ x: isLeft ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: isLeft ? '-100%' : '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className={`relative z-10 flex h-full flex-col border-border bg-background text-text shadow-xl ${isLeft ? 'mr-auto border-r' : 'ml-auto border-l'} ${SIZE[size] || SIZE.md}`}
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <h2 className="text-lg font-bold text-text">{title}</h2>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close drawer"
                className="cursor-pointer rounded-full p-1 text-muted transition hover:bg-primary/15 hover:text-text focus-visible:outline-2 focus-visible:outline-focus-ring"
              >
                <FiX className="size-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{children}</div>
            {footer && <div className="flex flex-wrap justify-end gap-2.5 border-t border-border px-5 py-4">{footer}</div>}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
