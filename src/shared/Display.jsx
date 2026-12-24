import { STATUS_STYLE } from '@/constants'
export const StatusBadge = ({ status, label }) => <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold capitalize ${STATUS_STYLE[status]}`}><i className="size-1.5 rounded-full bg-current" />{label ? `${label}: ${status}` : status}</span>
export const Avatar = ({ name = '?' }) => <span className="grid size-10 shrink-0 place-items-center rounded-full bg-linear-to-br from-mint2 to-mint text-sm font-bold text-forest">{name.split(' ').map((w) => w[0]).slice(0, 2).join('')}</span>
export const PageHeader = ({ title, subtitle, children }) => (
  <div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><h1 className="font-display text-lg font-semibold md:text-3xl font-semibold">{title}</h1><p className="text-soft">{subtitle}</p></div><div className="flex flex-wrap gap-3">{children}</div></div>
)
export function State({ query, empty, children }) {
  if (query.isLoading) return <div className="card animate-pulse text-soft">Loading...</div>
  if (query.isError) return <div className="card">Could not load. <button className="underline" onClick={() => query.refetch()}>Try again</button></div>
  if (!query.data?.length) return <div className="card text-soft">{empty}</div>
  return children
}
