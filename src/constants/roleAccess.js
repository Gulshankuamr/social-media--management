export const ROLES = {
  SUPER_ADMIN: 'SUPER_ADMIN',
  OWNER: 'OWNER',
}

export const ROLE_HOME = {
  [ROLES.SUPER_ADMIN]: '/',
  [ROLES.OWNER]: '/',
}

const SUPER_ADMIN_ROUTES = [
  '/',
  '/customers',
  '/profile',
  ...(import.meta.env.DEV ? ['/ui-kit'] : []),
]

/* Single source of truth for route guards and sidebar visibility.
 * SUPER_ADMIN: Dashboard, Customers, Profile (+ UI Kit in DEV only).
 * OWNER: Dashboard and Profile only.
 * All other modules are blocked (code kept intact).
 * Unknown roles have NO access.
 */
export const ROLE_ACCESS = {
  [ROLES.SUPER_ADMIN]: SUPER_ADMIN_ROUTES,
  [ROLES.OWNER]: ['/', '/profile'],
}

export const isKnownRole = (role) => Boolean(role && Object.prototype.hasOwnProperty.call(ROLE_ACCESS, role))

export const getHomeRoute = (role) => (isKnownRole(role) ? ROLE_HOME[role] : '/login')

export const hasRoleAccess = (role, path = '/') => {
  if (!isKnownRole(role)) return false
  const allowed = ROLE_ACCESS[role]
  if (allowed === '*') return true
  const normalized = path.split('?')[0]
  return allowed.some((rule) => (rule === '/' ? normalized === '/' : normalized === rule || normalized.startsWith(`${rule}/`)))
}
