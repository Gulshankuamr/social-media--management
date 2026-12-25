import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { IconButton } from '../actions/IconButton'

export function Pagination({ page = 1, totalPages = 1, onChange, className = '' }) {
  const safeTotal = Math.max(1, totalPages)
  const current = Math.min(Math.max(1, page), safeTotal)
  const pages = Array.from({ length: safeTotal }, (_, i) => i + 1).slice(
    Math.max(0, current - 3),
    Math.min(safeTotal, current + 2),
  )

  return (
    <nav aria-label="Pagination" className={`inline-flex items-center gap-1.5 ${className}`}>
      <IconButton
        size="sm"
        icon={FiChevronLeft}
        label="Previous page"
        disabled={current === 1}
        onClick={() => onChange?.(current - 1)}
      />
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          aria-current={p === current ? 'page' : undefined}
          onClick={() => onChange?.(p)}
          className={`grid size-8 cursor-pointer place-items-center rounded-full text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-focus-ring ${p === current ? 'bg-linear-to-br from-mint2 to-mint text-primary-fg shadow-sm' : 'border border-border bg-surface text-text hover:bg-primary/15'}`}
        >
          {p}
        </button>
      ))}
      <IconButton
        size="sm"
        icon={FiChevronRight}
        label="Next page"
        disabled={current === safeTotal}
        onClick={() => onChange?.(current + 1)}
      />
    </nav>
  )
}
