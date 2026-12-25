import { useState } from 'react'

const POS = {
  top: 'bottom-full left-1/2 mb-2 -translate-x-1/2',
  bottom: 'top-full left-1/2 mt-2 -translate-x-1/2',
  left: 'right-full top-1/2 mr-2 -translate-y-1/2',
  right: 'left-full top-1/2 ml-2 -translate-y-1/2',
}

export function Tooltip({ content, position = 'top', className = '', children }) {
  const [show, setShow] = useState(false)
  if (!content) return children

  return (
    <span
      className={`relative inline-flex ${className}`}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onFocus={() => setShow(true)}
      onBlur={() => setShow(false)}
    >
      {children}
      {show && (
        <span
          role="tooltip"
          className={`pointer-events-none absolute z-40 whitespace-nowrap rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-medium text-text shadow-md ${POS[position] || POS.top}`}
        >
          {content}
        </span>
      )}
    </span>
  )
}
