export const ROLES = {
  SUPER_ADMIN: 'SUPER_ADMIN',
  OWNER: 'OWNER',
}

export const ROLE_HOME = {
  [ROLES.SUPER_ADMIN]: '/',
  [ROLES.OWNER]: '/',
}

/* Single source of truth for route guards and sidebar visibility.
 * SUPER_ADMIN sees everything ('*').
 * OWNER (customer) sees only Dashboard ('/') and Profile ('/profile').
 * Unknown roles have NO access.
 */
export const ROLE_ACCESS = {
  [ROLES.SUPER_ADMIN]: '*',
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
