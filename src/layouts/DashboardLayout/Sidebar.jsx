import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { motion } from 'motion/react'
import { FiChevronLeft } from 'react-icons/fi'
import { menu } from './menuConfig'
import { useAuth } from '@/auth/useAuth'
import { ROLES, hasRoleAccess } from '@/constants/roleAccess'
import { usePendingCount } from '@/modules/Customers/queries/customerQueries'
import { Tooltip } from '@/shared/ui'

const item = 'flex h-12 w-full shrink-0 cursor-pointer items-center gap-3 rounded-full px-3.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-focus-ring'
const on = 'bg-linear-to-br from-mint2 to-mint text-primary-fg shadow-lg'
const off = 'bg-mint/10 hover:bg-mint/25'

export default function Sidebar() {
  const [open, setOpen] = useState(true)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()
  const isSuperAdmin = user?.role === ROLES.SUPER_ADMIN
  const pendingCount = usePendingCount(isSuperAdmin).data ?? 0

  const visibleMenu = menu.filter((m) => !m.sidebarHidden && hasRoleAccess(user?.role, m.path))
  const mainItems = visibleMenu.filter((m) => !m.pushBottom)
  const bottomItems = visibleMenu.filter((m) => m.pushBottom)

  const renderItem = ({ title, path, icon: Icon, badgeKey }) => {
    const active = path === '/' ? pathname === '/' : pathname.startsWith(`/${path.split('/')[1]}`)
    const badge = badgeKey === 'pendingCustomers' && pendingCount > 0 ? pendingCount : null

    const btn = (
      <button
        type="button"
        aria-current={active ? 'page' : undefined}
        className={`${item} ${active ? on : off}`}
        onClick={() => navigate(path)}
      >
        <Icon className="size-5 shrink-0" aria-hidden="true" />
        {open && (
          <>
            <span className="truncate">{title}</span>
            {badge !== null && (
              <span className={`ml-auto rounded-full px-2 py-0.5 text-[11px] font-bold ${active ? 'bg-black/15 text-primary-fg' : 'bg-warning-soft text-warning-fg'}`}>
                {badge}
              </span>
            )}
          </>
        )}
      </button>
    )

    if (!open) {
      return (
        <Tooltip key={path} content={badge !== null ? `${title} (${badge})` : title} position="right" className="w-full">
          {btn}
        </Tooltip>
      )
    }

    return <div key={path}>{btn}</div>
  }

  let lastGroup = null

  return (
    <motion.aside
      animate={{ width: open ? 248 : 76 }}
      className="sticky top-3 hidden h-[calc(100vh-1.5rem)] shrink-0 flex-col gap-2 overflow-y-auto overflow-x-hidden rounded-[2.4rem] border border-line bg-white/80 p-3 shadow-xl backdrop-blur md:flex dark:bg-side dark:text-white"
    >
      <button
        type="button"
        aria-label="Toggle sidebar"
        onClick={() => setOpen(!open)}
        className="mb-2 flex cursor-pointer items-center gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-focus-ring"
      >
        <img src="/logo.svg" alt="Logo" className="size-12 shrink-0 rounded-full object-contain" />
        {open && (
          <>
            <span className="whitespace-nowrap font-bold">Social Studio</span>
            <FiChevronLeft className="ml-auto" aria-hidden="true" />
          </>
        )}
      </button>

      <nav aria-label="Sidebar navigation" className="flex flex-1 flex-col gap-2">
        {mainItems.map((m) => {
          const showHeading = open && m.group && m.group !== lastGroup
          lastGroup = m.group
          return (
            <div key={m.path}>
              {showHeading && (
                <p className="mb-1.5 mt-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted/80">
                  {m.group}
                </p>
              )}
              {renderItem(m)}
            </div>
          )
        })}

        {bottomItems.length > 0 && (
          <div className="mt-auto space-y-1.5 pt-2">
            {open && bottomItems[0].group && (
              <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-muted/80">
                {bottomItems[0].group}
              </p>
            )}
            {bottomItems.map(renderItem)}
          </div>
        )}
      </nav>
    </motion.aside>
  )
}
