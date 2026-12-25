export function SidebarItem({ icon: Icon, label, active = false, badge, onClick, disabled = false, className = '' }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={`flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-focus-ring disabled:cursor-not-allowed disabled:opacity-45 ${active ? 'bg-linear-to-br from-mint2 to-mint text-primary-fg font-semibold shadow-sm' : 'text-muted hover:bg-primary/15 hover:text-text'} ${className}`}
    >
      <span className="inline-flex min-w-0 items-center gap-2.5">
        {Icon && <Icon className="size-4 shrink-0" aria-hidden="true" />}
        <span className="truncate">{label}</span>
      </span>
      {badge !== undefined && (
        <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${active ? 'bg-black/15 text-primary-fg' : 'bg-primary/20 text-text'}`}>
          {badge}
        </span>
      )}
    </button>
  )
}
