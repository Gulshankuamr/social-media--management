export const ROUTES = { LOGIN: '/login', HOME: '/', ACCOUNTS: '/accounts', POSTS: '/posts', NEW_POST: '/posts/create', CALENDAR: '/calendar', LOGS: '/logs' }
export const API = {
  LOGIN: '/auth/login', ACCOUNTS: '/social-accounts', CONNECT: (p) => `/social-accounts/${p}/connect`, ACCOUNT: (id) => `/social-accounts/${id}`,
  REGISTER: '/auth/register',
  UPLOAD: '/media/upload', POSTS: '/posts', POST: (id) => `/posts/${id}`, PUBLISH: (id) => `/posts/${id}/publish`, SCHEDULE: (id) => `/posts/${id}/schedule`,
  CANCEL: (id) => `/posts/${id}/cancel`, MEDIA: '/media', USERS: '/users',
  RETRY: (id) => `/post-platforms/${id}/retry`, LOGS: '/publishing-logs',
}
export const PLATFORMS = { facebook: 'Facebook', instagram: 'Instagram', linkedin: 'LinkedIn' }
export const STATUS_STYLE = {
  draft: 'bg-slate-500/20', scheduled: 'bg-amber-500/25', queued: 'bg-sky-500/25', processing: 'bg-violet-500/25',
  published: 'bg-emerald-500/25', failed: 'bg-rose-500/30', cancelled: 'bg-slate-500/20', connected: 'bg-emerald-500/25',
}
