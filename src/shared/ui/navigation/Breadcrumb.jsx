import { FiChevronRight } from 'react-icons/fi'
import { Link } from 'react-router'

export function Breadcrumb({ items = [], className = '' }) {
  return (
    <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-1.5 text-sm ${className}`}>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1
        return (
          <span key={item.label || idx} className="inline-flex items-center gap-1.5">
            {isLast || !item.to ? (
              <span aria-current={isLast ? 'page' : undefined} className={isLast ? 'font-semibold text-text' : 'text-muted'}>
                {item.label}
              </span>
            ) : (
              <Link to={item.to} className="text-muted transition hover:text-text">
                {item.label}
              </Link>
            )}
            {!isLast && <FiChevronRight className="size-3.5 text-muted" aria-hidden="true" />}
          </span>
        )
      })}
    </nav>
  )
}
