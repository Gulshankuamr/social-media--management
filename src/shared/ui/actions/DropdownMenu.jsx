import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { FiMoreVertical } from 'react-icons/fi'
import { IconButton } from './IconButton'

export function DropdownMenu({
  trigger,
  items = [],
  align = 'right',
  disabled = false,
  className = '',
  menuClassName = '',
}) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const triggerRef = useRef(null)
  const itemRefs = useRef([])

  const closeMenu = (returnFocus = false) => {
    setOpen(false)
    if (returnFocus) {
      const target = triggerRef.current?.querySelector('button, [tabindex]') || triggerRef.current
      target?.focus()
    }
  }

  useEffect(() => {
    if (!open) return
    const focusable = () => itemRefs.current.filter((el) => el && !el.disabled)
    const raf = requestAnimationFrame(() => focusable()[0]?.focus())

    const onPointerDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) closeMenu(false)
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        closeMenu(true)
        return
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault()
        const list = focusable()
        if (!list.length) return
        const idx = list.indexOf(document.activeElement)
        const next = e.key === 'ArrowDown' ? (idx + 1) % list.length : (idx - 1 + list.length) % list.length
        list[next]?.focus()
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const alignClass = align === 'left' ? 'left-0' : 'right-0'

  return (
    <div ref={rootRef} className={`relative inline-block ${className}`}>
      {trigger ? (
        <span
          ref={triggerRef}
          onClick={() => !disabled && setOpen((o) => !o)}
          aria-expanded={open}
          aria-haspopup="menu"
          className="inline-flex"
        >
          {trigger}
        </span>
      ) : (
        <span ref={triggerRef} className="inline-flex">
          <IconButton
            icon={FiMoreVertical}
            label="Open menu"
            aria-expanded={open}
            aria-haspopup="menu"
            disabled={disabled}
            onClick={() => setOpen((o) => !o)}
          />
        </span>
      )}
      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.14 }}
            className={`absolute top-full z-30 mt-2 min-w-44 rounded-2xl border border-border bg-background p-1.5 shadow-xl ${alignClass} ${menuClassName}`}
          >
            {items.map((item, i) => {
              if (item.divider) {
                return <div key={`div-${i}`} role="separator" className="my-1 border-t border-border" />
              }
              const Icon = item.icon
              const dangerClass = item.danger ? 'text-danger hover:bg-danger-soft' : 'text-text hover:bg-primary/15'
              return (
                <button
                  key={item.label || i}
                  ref={(el) => { itemRefs.current[i] = el }}
                  role="menuitem"
                  type="button"
                  disabled={item.disabled}
                  onClick={() => {
                    if (item.disabled) return
                    closeMenu(true)
                    item.onClick?.()
                  }}
                  className={`flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-focus-ring disabled:cursor-not-allowed disabled:opacity-45 ${dangerClass}`}
                >
                  {Icon && <Icon className="size-4 shrink-0" aria-hidden="true" />}
                  <span className="truncate">{item.label}</span>
                </button>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
