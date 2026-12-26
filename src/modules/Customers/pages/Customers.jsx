import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { FiChevronLeft, FiChevronRight, FiUsers } from 'react-icons/fi'
import {
  ActionButton, Avatar, Badge, Button, ConfirmModal, EmptyState, ErrorState,
  PageHeader, Skeleton, StatusBadge,
} from '@/shared/ui'
import { formatDate } from '@/utils/formatDate'
import { getApiErrorMessage } from '@/services/axiosInstance'
import {
  useApproveCustomer, useCustomerCount, useCustomers,
  useRejectCustomer, useUpdateCustomer, useUpdateCustomerStatus,
} from '../queries/customerQueries'
import { EditCustomerModal, RejectCustomerModal, ViewCustomerModal } from '../components/CustomerModals'

const PAGE_SIZES = [10, 20, 50]
const TABS = [
  { value: 'ALL', label: 'All', empty: 'No customer accounts exist yet.' },
  { value: 'PENDING', label: 'Pending', empty: 'No customers are awaiting approval right now.' },
  { value: 'APPROVED', label: 'Approved', empty: 'No approved customers found.' },
  { value: 'SUSPENDED', label: 'Suspended', empty: 'No suspended customers right now.' },
  { value: 'REJECTED', label: 'Rejected', empty: 'No rejected customers found.' },
]

const CONFIRM_COPY = {
  approve: { title: 'Approve customer?', confirmLabel: 'Approve', variant: 'primary' },
  suspend: { title: 'Suspend customer?', confirmLabel: 'Suspend', variant: 'warning' },
  reactivate: { title: 'Reactivate customer?', confirmLabel: 'Reactivate', variant: 'primary' },
}

const getOwner = (customer) => customer?.memberships?.[0]?.user ?? {}

export default function Customers() {
  const [status, setStatus] = useState('ALL')
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(20)
  const [viewId, setViewId] = useState(null)
  const [editing, setEditing] = useState(null)
  const [rejecting, setRejecting] = useState(null)
  const [confirmState, setConfirmState] = useState(null) // { type, customer }
  const [busyAction, setBusyAction] = useState(null) // { id, action }

  const listQuery = useCustomers({ status, page, limit })
  const allCount = useCustomerCount('ALL')
  const pendingCount = useCustomerCount('PENDING')
  const approvedCount = useCustomerCount('APPROVED')
  const suspendedCount = useCustomerCount('SUSPENDED')
  const rejectedCount = useCustomerCount('REJECTED')

  const counts = {
    ALL: allCount.data?.total,
    PENDING: pendingCount.data?.total,
    APPROVED: approvedCount.data?.total,
    SUSPENDED: suspendedCount.data?.total,
    REJECTED: rejectedCount.data?.total,
  }

  const updateMut = useUpdateCustomer()
  const approveMut = useApproveCustomer()
  const rejectMut = useRejectCustomer()
  const statusMut = useUpdateCustomerStatus()

  const rows = listQuery.data?.data ?? []
  const meta = listQuery.data?.meta ?? { page, limit, total: 0 }
  const total = meta.total || 0
  const totalPages = Math.max(1, Math.ceil(total / (meta.limit || limit)))
  const startItem = total === 0 ? 0 : (page - 1) * limit + 1
  const endItem = Math.min(total, page * limit)
  const activeTab = TABS.find((t) => t.value === status) ?? TABS[0]

  /* If current page becomes empty after an action, step back to the previous page */
  useEffect(() => {
    if (!listQuery.isLoading && !listQuery.isFetching && rows.length === 0 && page > 1 && total > 0) {
      setPage((p) => Math.max(1, p - 1))
    }
  }, [listQuery.isLoading, listQuery.isFetching, rows.length, page, total])

  const changeTab = (next) => {
    setStatus(next)
    setPage(1)
  }

  const handleConfirm = () => {
    if (!confirmState) return
    const { type, customer } = confirmState
    setBusyAction({ id: customer.id, action: type })
    const onSettled = () => {
      setBusyAction(null)
      setConfirmState(null)
    }
    if (type === 'approve') approveMut.mutate(customer.id, { onSettled })
    else if (type === 'suspend') statusMut.mutate({ id: customer.id, status: 'SUSPENDED' }, { onSettled })
    else if (type === 'reactivate') statusMut.mutate({ id: customer.id, status: 'APPROVED' }, { onSettled })
  }

  const handleEdit = (payload) => {
    setBusyAction({ id: payload.id, action: 'edit' })
    updateMut.mutate(payload, {
      onSuccess: () => setEditing(null),
      onSettled: () => setBusyAction(null),
    })
  }

  const handleReject = (payload) => {
    setBusyAction({ id: payload.id, action: 'reject' })
    rejectMut.mutate(payload, {
      onSuccess: () => setRejecting(null),
      onSettled: () => setBusyAction(null),
    })
  }

  /* Row actions decided strictly by row.status — View & Edit always right-aligned in the same column */
  const renderActions = (customer, mobile = false) => {
    const s = customer.status
    const rowBusy = busyAction?.id === customer.id
    const isLoading = (act) => rowBusy && busyAction?.action === act

    const primaryActions = (
      <>
        {s === 'PENDING' && (
          <>
            <ActionButton
              action="approve"
              withLabel
              size="sm"
              loading={isLoading('approve')}
              disabled={rowBusy}
              className={mobile ? 'flex-1' : ''}
              onClick={() => setConfirmState({ type: 'approve', customer })}
            />
            <ActionButton
              action="reject"
              withLabel
              size="sm"
              loading={isLoading('reject')}
              disabled={rowBusy}
              className={mobile ? 'flex-1' : ''}
              onClick={() => setRejecting(customer)}
            />
          </>
        )}
        {s === 'APPROVED' && (
          <ActionButton
            action="suspend"
            withLabel
            size="sm"
            loading={isLoading('suspend')}
            disabled={rowBusy}
            className={mobile ? 'flex-1' : ''}
            onClick={() => setConfirmState({ type: 'suspend', customer })}
          />
        )}
        {s === 'SUSPENDED' && (
          <ActionButton
            action="reactivate"
            withLabel
            size="sm"
            loading={isLoading('reactivate')}
            disabled={rowBusy}
            className={mobile ? 'flex-1' : ''}
            onClick={() => setConfirmState({ type: 'reactivate', customer })}
          />
        )}
      </>
    )

    const iconActions = (
      <div className="inline-flex shrink-0 items-center gap-1.5">
        <ActionButton action="view" size="sm" disabled={rowBusy} onClick={() => setViewId(customer.id)} />
        <ActionButton action="edit" size="sm" loading={isLoading('edit')} disabled={rowBusy} onClick={() => setEditing(customer)} />
      </div>
    )

    if (mobile) {
      return (
        <div className="flex w-full items-center gap-2 pt-3">
          <div className="flex flex-1 flex-wrap gap-2">{primaryActions}</div>
          {iconActions}
        </div>
      )
    }

    return (
      <div className="flex items-center justify-end gap-2">
        <div className="inline-flex items-center gap-1.5">{primaryActions}</div>
        {iconActions}
      </div>
    )
  }

  const confirmMeta = confirmState ? CONFIRM_COPY[confirmState.type] : null

  return (
    <>
      <PageHeader title="Customers" subtitle="Review, approve, rename, suspend, or reactivate customer accounts" />

      {/* Sliding indicator tabs with live counts */}
      <div role="tablist" aria-label="Customer status filter" className="mb-4 inline-flex max-w-full flex-wrap gap-1 rounded-3xl border border-border bg-surface p-1">
        {TABS.map((tab) => {
          const active = status === tab.value
          const count = counts[tab.value]
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => changeTab(tab.value)}
              className={`relative inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-focus-ring ${active ? 'text-primary-fg' : 'text-muted hover:text-text'}`}
            >
              {active && (
                <motion.span
                  layoutId="customers-active-tab"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-linear-to-br from-mint2 to-mint shadow-sm"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
              {typeof count === 'number' && (
                <Badge
                  size="sm"
                  variant={active ? 'neutral' : tab.value === 'PENDING' && count > 0 ? 'warning' : 'neutral'}
                  className={`relative z-10 ${active ? '!bg-black/15 !text-primary-fg' : ''}`}
                >
                  {count}
                </Badge>
              )}
            </button>
          )
        })}
      </div>

      {/* Main container */}
      <div className="card overflow-hidden !p-0">
        {listQuery.isLoading ? (
          <div className="space-y-2 p-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-14 w-full" />
            ))}
          </div>
        ) : listQuery.isError ? (
          <div className="p-4">
            <ErrorState
              title="Could not load customers"
              description={getApiErrorMessage(listQuery.error, 'Failed to fetch customers from the server.')}
              onRetry={() => listQuery.refetch()}
              className="!border-0 !bg-transparent !shadow-none"
            />
          </div>
        ) : !rows.length ? (
          <div className="p-4">
            <EmptyState
              icon={FiUsers}
              title={`No ${status === 'ALL' ? '' : `${status.toLowerCase()} `}customers`}
              description={activeTab.empty}
              className="!border-0 !bg-transparent !shadow-none"
            />
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[780px] border-collapse text-left text-sm">
                <thead className="border-b border-border bg-primary/5 text-xs uppercase tracking-wider text-muted">
                  <tr>
                    <th className="px-5 py-3.5 font-semibold">Customer</th>
                    <th className="px-4 py-3.5 font-semibold">Status</th>
                    <th className="px-4 py-3.5 font-semibold">Created</th>
                    <th className="px-4 py-3.5 font-semibold">Approved</th>
                    <th className="px-5 py-3.5 text-right font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <AnimatePresence initial={false}>
                    {rows.map((customer) => {
                      const owner = getOwner(customer)
                      return (
                        <motion.tr
                          key={customer.id}
                          layout
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: -12 }}
                          transition={{ duration: 0.18 }}
                          className="transition-colors hover:bg-primary/10"
                        >
                          <td className="px-5 py-3.5">
                            <div className="flex items-center gap-3">
                              <Avatar name={customer.name || owner.name} size="sm" />
                              <div className="min-w-0">
                                <p className="truncate font-semibold text-text">{customer.name}</p>
                                <p className="truncate text-xs text-muted">{owner.email || '—'}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3.5">
                            <StatusBadge status={customer.status} />
                          </td>
                          <td className="px-4 py-3.5 text-muted">
                            {customer.createdAt ? formatDate(customer.createdAt) : '—'}
                          </td>
                          <td className="px-4 py-3.5 text-muted">
                            {customer.approvedAt ? formatDate(customer.approvedAt) : '—'}
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            {renderActions(customer)}
                          </td>
                        </motion.tr>
                      )
                    })}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>

            {/* Mobile Card View */}
            <div className="divide-y divide-border md:hidden">
              <AnimatePresence initial={false}>
                {rows.map((customer) => {
                  const owner = getOwner(customer)
                  return (
                    <motion.div
                      key={customer.id}
                      layout
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.18 }}
                      className="p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <Avatar name={customer.name || owner.name} size="sm" />
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-text">{customer.name}</p>
                            <p className="truncate text-xs text-muted">{owner.email || '—'}</p>
                          </div>
                        </div>
                        <StatusBadge status={customer.status} />
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-muted">
                        <div>
                          <span className="block">Created</span>
                          <span className="font-medium text-text">{customer.createdAt ? formatDate(customer.createdAt) : '—'}</span>
                        </div>
                        <div>
                          <span className="block">Approved</span>
                          <span className="font-medium text-text">{customer.approvedAt ? formatDate(customer.approvedAt) : '—'}</span>
                        </div>
                      </div>
                      {renderActions(customer, true)}
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </div>

            {/* Pagination Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-3 text-xs text-muted">
              <div className="flex flex-wrap items-center gap-3">
                <span>
                  Showing <span className="font-semibold text-text">{startItem}–{endItem}</span> of{' '}
                  <span className="font-semibold text-text">{total}</span>
                </span>
                <label className="inline-flex items-center gap-1.5">
                  <span>Rows:</span>
                  <select
                    aria-label="Rows per page"
                    value={limit}
                    onChange={(e) => { setLimit(Number(e.target.value)); setPage(1) }}
                    className="cursor-pointer rounded-lg border border-border bg-surface px-2 py-1 text-xs font-semibold text-text outline-none focus-visible:outline-2 focus-visible:outline-focus-ring"
                  >
                    {PAGE_SIZES.map((sz) => (
                      <option key={sz} value={sz}>{sz}</option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  icon={FiChevronLeft}
                  disabled={page <= 1 || listQuery.isFetching}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  Previous
                </Button>
                <span className="px-1 font-medium text-text">
                  {page} / {totalPages}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  disabled={page >= totalPages || listQuery.isFetching}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                >
                  Next
                  <FiChevronRight className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Modals */}
      <ViewCustomerModal customerId={viewId} onClose={() => setViewId(null)} />

      <EditCustomerModal
        customer={editing}
        loading={updateMut.isPending}
        onClose={() => setEditing(null)}
        onSave={handleEdit}
      />

      <RejectCustomerModal
        customer={rejecting}
        loading={rejectMut.isPending}
        onClose={() => setRejecting(null)}
        onReject={handleReject}
      />

      <ConfirmModal
        open={Boolean(confirmState)}
        title={confirmMeta?.title}
        message={confirmState?.customer?.name ? `Customer: ${confirmState.customer.name}` : 'Please confirm to continue.'}
        confirmLabel={confirmMeta?.confirmLabel}
        variant={confirmMeta?.variant}
        loading={approveMut.isPending || statusMut.isPending}
        onClose={() => setConfirmState(null)}
        onConfirm={handleConfirm}
      />
    </>
  )
}
