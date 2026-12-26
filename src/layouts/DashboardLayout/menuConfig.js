import { FiHome, FiUserCheck, FiGrid, FiUser } from 'react-icons/fi'

/* Single source of truth for sidebar & mobile nav items.
 * Filtered at runtime by roleAccess.js (hasRoleAccess).
 */
export const menu = [
  { title: 'Dashboard', path: '/', icon: FiHome, group: 'Overview' },
  { title: 'Customers', path: '/customers', icon: FiUserCheck, group: 'Management', badgeKey: 'pendingCustomers' },
  { title: 'Profile', path: '/profile', icon: FiUser, group: 'Account', sidebarHidden: true },
  ...(import.meta.env.DEV
    ? [{ title: 'UI Kit', path: '/ui-kit', icon: FiGrid, group: 'Developer', pushBottom: true }]
    : []),
]
