export function TopBar({ title, left, right, className = '' }) {
  return (
    <header className={`card flex flex-wrap items-center justify-between gap-3 !rounded-full !px-4 !py-2.5 ${className}`}>
      <div className="flex min-w-0 items-center gap-2.5">
        {left}
        {title && <p className="truncate text-sm font-semibold text-text">{title}</p>}
      </div>
      {right && <div className="flex items-center gap-2">{right}</div>}
    </header>
  )
}
