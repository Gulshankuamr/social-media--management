/* Saare API endpoints sirf yahan. Base URL .env ke VITE_API_URL me. Module wise likho. */
export const API = {
  // Auth
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',

  // Social Accounts
  ACCOUNTS: '/social-accounts',
  ACCOUNT: (id) => `/social-accounts/${id}`,
  CONNECT: (platform) => `/social-accounts/${platform}/connect`,

  // Posts and publishing
  POSTS: '/posts',
  POST: (id) => `/posts/${id}`,
  PUBLISH: (id) => `/posts/${id}/publish`,
  SCHEDULE: (id) => `/posts/${id}/schedule`,
  CANCEL: (id) => `/posts/${id}/cancel`,
  RETRY: (id) => `/post-platforms/${id}/retry`,

  // Media
  MEDIA: '/media',
  UPLOAD: '/media/upload',

  // Logs
  LOGS: '/publishing-logs',

  // Users
  USERS: '/users',
}
