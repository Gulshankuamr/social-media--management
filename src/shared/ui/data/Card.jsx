export function Card({ title, subtitle, actions, footer, className = '', children }) {
  return (
    <div className={`card ${className}`}>
      {(title || subtitle || actions) && (
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            {title && <h3 className="text-base font-semibold text-text">{title}</h3>}
            {subtitle && <p className="text-xs text-muted">{subtitle}</p>}
          </div>
          {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </div>
      )}
      {children}
      {footer && <div className="mt-4 border-t border-border pt-3">{footer}</div>}
    </div>
  )
}
