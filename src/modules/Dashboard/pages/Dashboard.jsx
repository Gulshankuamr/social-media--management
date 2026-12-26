import { Link } from 'react-router'
import { FiArrowRight, FiCheckCircle, FiClock, FiInbox, FiPauseCircle, FiUsers } from 'react-icons/fi'
import { useAuth } from '@/auth/useAuth'
import {
  AlertPopup, Avatar, Card, EmptyState, ErrorState, PageHeader, Skeleton, StatCard, StatusBadge,
} from '@/shared/ui'
import { ROLES } from '@/constants/roleAccess'
import { formatDate } from '@/utils/formatDate'
import { getApiErrorMessage } from '@/services/axiosInstance'
import { useCustomerCount, useCustomers } from '@/modules/Customers/queries/customerQueries'

const getGreeting = () => {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

function SuperAdminDashboard({ name }) {
  const totalQ = useCustomerCount('ALL')
  const pendingQ = useCustomerCount('PENDING')
  const approvedQ = useCustomerCount('APPROVED')
  const suspendedQ = useCustomerCount('SUSPENDED')
  const latestPendingQ = useCustomers({ status: 'PENDING', page: 1, limit: 5 })

  const countsLoading = totalQ.isLoading || pendingQ.isLoading || approvedQ.isLoading || suspendedQ.isLoading
  const countsError = totalQ.isError || pendingQ.isError || approvedQ.isError || suspendedQ.isError
  const missingAllMeta = totalQ.isSuccess && !totalQ.data?.hasMeta
  const pendingRows = latestPendingQ.data?.data ?? []

  return (
    <>
      <PageHeader
        title={`${getGreeting()}, ${name || 'Super Admin'}`}
        subtitle="Customer accounts overview powered by live admin API."
      >
        <Link
          to="/customers"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-linear-to-br from-mint2 to-mint px-5 text-sm font-semibold text-primary-fg shadow-md"
        >
          Manage customers <FiArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </PageHeader>

      {missingAllMeta && (
        <AlertPopup
          variant="warning"
          title="Meta missing on All customers list"
          message="GET /admin/customers (without status) did not return meta.total, so the Total card shows the current page count."
          className="mb-4"
        />
      )}

      {countsError ? (
        <ErrorState
          title="Could not load customer counts"
          description={getApiErrorMessage(totalQ.error || pendingQ.error || approvedQ.error || suspendedQ.error)}
          onRetry={() => {
            totalQ.refetch()
            pendingQ.refetch()
            approvedQ.refetch()
            suspendedQ.refetch()
          }}
          className="mb-5"
        />
      ) : countsLoading ? (
        <div className="mb-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-28 w-full rounded-3xl" />)}
        </div>
      ) : (
        <div className="mb-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard label="Total customers" value={totalQ.data?.total ?? 0} icon={FiUsers} />
          <StatCard label="Pending" value={pendingQ.data?.total ?? 0} icon={FiClock} />
          <StatCard label="Approved" value={approvedQ.data?.total ?? 0} icon={FiCheckCircle} />
          <StatCard label="Suspended" value={suspendedQ.data?.total ?? 0} icon={FiPauseCircle} />
        </div>
      )}

      <Card
        title="Latest pending customers"
        subtitle="Up to 5 accounts awaiting approval"
        actions={
          <Link to="/customers" className="text-xs font-semibold text-secondary hover:underline dark:text-primary">
            View all
          </Link>
        }
      >
        {latestPendingQ.isLoading ? (
          <div className="space-y-2">
            {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-14 w-full" />)}
          </div>
        ) : latestPendingQ.isError ? (
          <ErrorState
            title="Could not load pending customers"
            description={getApiErrorMessage(latestPendingQ.error)}
            onRetry={() => latestPendingQ.refetch()}
            className="!border-0 !bg-transparent !py-4 !shadow-none"
          />
        ) : !pendingRows.length ? (
          <EmptyState
            icon={FiCheckCircle}
            title="No pending customers"
            description="All customer registrations have been reviewed."
            className="!border-0 !bg-transparent !py-6 !shadow-none"
          />
        ) : (
          <ul className="divide-y divide-border">
            {pendingRows.map((c) => {
              const owner = c.memberships?.[0]?.user ?? {}
              return (
                <li key={c.id} className="flex flex-wrap items-center gap-3 py-3 first:pt-0 last:pb-0">
                  <Avatar name={c.name || owner.name} size="sm" />
                  <div className="mr-auto min-w-0">
                    <p className="truncate text-sm font-semibold text-text">{c.name}</p>
                    <p className="truncate text-xs text-muted">{owner.email || '—'}</p>
                  </div>
                  <span className="text-xs text-muted">{c.createdAt ? formatDate(c.createdAt) : '—'}</span>
                  <StatusBadge status={c.status} />
                </li>
              )
            })}
          </ul>
        )}
      </Card>
    </>
  )
}

export default function Dashboard() {
  const { user } = useAuth()
  if (user?.role === ROLES.SUPER_ADMIN) {
    return <SuperAdminDashboard name={user.name} />
  }

  return (
    <>
      <PageHeader
        title={`${getGreeting()}, ${user?.name || 'Customer'}`}
        subtitle="Your dashboard will show live posts and analytics once those APIs are connected."
      />
      <EmptyState
        icon={FiInbox}
        title="No dashboard data yet"
        description="Posts, accounts, and analytics modules are coming soon. Manage your account from Profile."
      />
    </>
  )
}
