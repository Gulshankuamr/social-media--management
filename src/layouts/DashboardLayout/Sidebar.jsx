import { useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router'
import { motion } from 'motion/react'
import { FiChevronDown, FiChevronLeft } from 'react-icons/fi'
import { menu } from './menuConfig'
import { useAuth } from '@/auth/useAuth'
import { hasRoleAccess } from '@/constants/roleAccess'

const item = 'flex h-12 w-full shrink-0 cursor-pointer items-center gap-3 rounded-full px-3.5 text-sm font-semibold'
const on = 'bg-linear-to-br from-mint2 to-mint text-forest shadow-lg'
const off = 'bg-mint/10 hover:bg-mint/25'

export default function Sidebar() {
  const [open, setOpen] = useState(true)
  const [group, setGroup] = useState(null)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()

  const visibleMenu = menu.filter((m) => hasRoleAccess(user?.role, m.path))

  return (
    <motion.aside animate={{ width: open ? 248 : 76 }} className="sticky top-3 hidden h-[calc(100vh-1.5rem)] shrink-0 flex-col gap-2 overflow-y-auto overflow-x-hidden rounded-[2.4rem] border border-line bg-white/80 p-3 shadow-xl backdrop-blur md:flex dark:bg-side dark:text-white">
      <button aria-label="Toggle sidebar" onClick={() => setOpen(!open)} className="mb-2 flex cursor-pointer items-center gap-3">
        <img src="/logo.svg" alt="Logo" className="size-12 shrink-0 rounded-full object-contain" />
        {open && (
          <>
            <span className="whitespace-nowrap font-bold">Social Studio</span>
            <FiChevronLeft className="ml-auto" />
          </>
        )}
      </button>

      {visibleMenu.map(({ title, path, icon: Icon, children }) => {
        const active = path === '/' ? pathname === '/' : pathname.startsWith(`/${path.split('/')[1]}`)
        const expanded = children && open && (group ? group === title : active)
        return (
          <div key={title} className={title === 'UI Kit' ? 'mt-auto' : ''}>
            <button
              title={title}
              aria-expanded={children ? !!expanded : undefined}
              className={`${item} ${active ? on : off}`}
              onClick={() => { setGroup(expanded ? 'none' : title); navigate(path) }}
            >
              <Icon className="size-5 shrink-0" />
              {open && title}
              {children && open && <FiChevronDown className={`ml-auto ${expanded ? 'rotate-180' : ''}`} />}
            </button>
            {expanded && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="ml-6 mt-1 border-l border-line pl-3">
                {children.map(([name, to]) => (
                  <NavLink
                    key={to}
                    to={to}
                    end
                    className={({ isActive }) => `block rounded-xl px-3 py-2 text-sm ${isActive ? 'bg-mint/25 font-bold' : 'opacity-70 hover:opacity-100'}`}
                  >
                    {name}
                  </NavLink>
                ))}
              </motion.div>
            )}
          </div>
        )
      })}
    </motion.aside>
  )
}
