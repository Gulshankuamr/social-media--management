export const ROUTES = { LOGIN: '/login', HOME: '/', ACCOUNTS: '/accounts', POSTS: '/posts', NEW_POST: '/posts/create', CALENDAR: '/calendar', LOGS: '/logs' }
export { API } from './apiEndpoints'
export const PLATFORMS = { facebook: 'Facebook', instagram: 'Instagram', linkedin: 'LinkedIn' }
export const STATUS_STYLE = {
  draft: 'bg-slate-500/20', scheduled: 'bg-amber-500/25', queued: 'bg-sky-500/25', processing: 'bg-violet-500/25',
  published: 'bg-emerald-500/25', failed: 'bg-rose-500/30', cancelled: 'bg-slate-500/20', connected: 'bg-emerald-500/25',
  PENDING: 'bg-warning-soft text-warning-fg',
  APPROVED: 'bg-success-soft text-success-fg',
  SUSPENDED: 'bg-danger-soft text-danger',
  REJECTED: 'bg-neutral-soft text-muted',
}
