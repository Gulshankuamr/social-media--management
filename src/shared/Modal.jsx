import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { FiX } from 'react-icons/fi'
import { Button } from './Button'
/* native <dialog>: Esc aur focus trap khud milta hai */
export function Modal({ open, title, onClose, children }) {
  const ref = useRef(null)
  useEffect(() => { if (open) ref.current?.showModal() }, [open])
  if (!open) return null
  return (
    <dialog ref={ref} onClose={onClose} className="m-auto w-[min(32rem,92vw)] rounded-3xl border border-line bg-(--bg) p-6 text-ink shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <div className="mb-4 flex items-center justify-between"><h2 className="text-xl font-bold">{title}</h2><button onClick={onClose} aria-label="Close" className="cursor-pointer"><FiX className="size-5" /></button></div>
        {children}
      </motion.div>
    </dialog>
  )
}
export const ConfirmModal = ({ open, title, confirmLabel = 'Delete', onClose, onConfirm }) => (
  <Modal open={open} title={title} onClose={onClose}><p className="mb-5 text-soft">Please confirm to continue.</p>
    <div className="grid grid-cols-2 gap-3"><Button variant="ghost" onClick={onClose}>Cancel</Button><Button variant="danger" onClick={onConfirm}>{confirmLabel}</Button></div></Modal>
)
