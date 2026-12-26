import { NavLink, Outlet, useLocation } from 'react-router'
import { motion } from 'motion/react'
import Sidebar from './Sidebar'
import Navbar from './Navbar'
import { menu } from './menuConfig'
import { useAuth } from '@/auth/useAuth'
import { ROLES, hasRoleAccess } from '@/constants/roleAccess'
import { usePendingCount } from '@/modules/Customers/queries/customerQueries'

export default function DashboardLayout() {
  const { user } = useAuth()
  const { pathname, search } = useLocation()
  const isSuperAdmin = user?.role === ROLES.SUPER_ADMIN
  const pendingCount = usePendingCount(isSuperAdmin).data ?? 0
  const visibleMenu = menu.filter((m) => !m.sidebarHidden && hasRoleAccess(user?.role, m.path))

  return (
    <div className="flex min-h-screen gap-4 p-3 pb-24 md:pb-3">
      <Sidebar />
      <div className="min-w-0 flex-1 px-1 md:px-3">
        <Navbar />
        <motion.main key={pathname + search} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Outlet />
        </motion.main>
      </div>
      <nav aria-label="Mobile navigation" className="fixed inset-x-3 bottom-3 z-10 flex justify-around gap-1 overflow-x-auto rounded-full border border-line bg-(--bg) p-2 md:hidden">
        {visibleMenu.map(({ title, path, icon: Icon, badgeKey }) => {
          const badge = badgeKey === 'pendingCustomers' && pendingCount > 0 ? pendingCount : null
          return (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              aria-label={badge !== null ? `${title} (${badge})` : title}
              className={({ isActive }) => `relative rounded-full p-3 transition ${isActive ? 'bg-linear-to-br from-mint2 to-mint text-primary-fg shadow-sm' : 'text-text'}`}
            >
              <Icon className="size-5" aria-hidden="true" />
              {badge !== null && (
                <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-warning" aria-hidden="true" />
              )}
            </NavLink>
          )
        })}
      </nav>
    </div>
  )
}
