/* All API endpoints in one place. Base URL comes from VITE_API_BASE_URL (/api/v1). */
export const API = {
  // Auth
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  REFRESH: '/auth/refresh', // Kept in one constant
  LOGOUT: '/auth/logout',
  ME: '/auth/me',

  // Customer Profile
  CUSTOMER_PROFILE: '/customer/profile',
  CUSTOMER_PASSWORD: '/customer/profile/password',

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
