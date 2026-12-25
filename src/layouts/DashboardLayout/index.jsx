import { NavLink, Outlet, useLocation } from 'react-router'
import { motion } from 'motion/react'
import Sidebar from './Sidebar'
import Navbar from './Navbar'
import { menu } from './menuConfig'
import { useAuth } from '@/auth/useAuth'
import { hasRoleAccess } from '@/constants/roleAccess'

export default function DashboardLayout() {
  const { user } = useAuth()
  const { pathname, search } = useLocation()
  const visibleMenu = menu.filter((m) => hasRoleAccess(user?.role, m.path))

  return (
    <div className="flex min-h-screen gap-4 p-3 pb-24 md:pb-3">
      <Sidebar />
      <div className="min-w-0 flex-1 px-1 md:px-3">
        <Navbar />
        <motion.main key={pathname + search} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Outlet />
        </motion.main>
      </div>
      <nav className="fixed inset-x-3 bottom-3 z-10 flex justify-start gap-1 overflow-x-auto rounded-full border border-line bg-(--bg) p-2 md:hidden">
        {visibleMenu.map(({ title, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            aria-label={title}
            className={({ isActive }) => `rounded-full p-3 ${isActive ? 'bg-mint text-forest' : ''}`}
          >
            <Icon className="size-5" />
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
