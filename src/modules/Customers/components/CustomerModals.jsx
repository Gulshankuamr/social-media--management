import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'motion/react'
import {
  AlertPopup, Avatar, Button, ErrorState, Input, Modal, Skeleton, StatusBadge, Textarea,
} from '@/shared/ui'
import { formatDate } from '@/utils/formatDate'
import { useCustomerDetail } from '../queries/customerQueries'

const nameSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
})

const rejectSchema = z.object({
  reason: z.string().trim().min(1, 'Reason is required'),
})

const getOwner = (customer) => customer?.memberships?.[0]?.user ?? {}

export function ViewCustomerModal({ customerId, onClose }) {
  const detailQuery = useCustomerDetail(customerId)
  const customer = detailQuery.data
  const owner = getOwner(customer)

  return (
    <Modal open={Boolean(customerId)} size="md" title="Customer Details" onClose={onClose}>
      {detailQuery.isLoading ? (
        <div className="space-y-3">
          <Skeleton className="h-12 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
          <Skeleton className="h-16 w-full" />
        </div>
      ) : detailQuery.isError ? (
        <ErrorState
          title="Could not load customer"
          onRetry={() => detailQuery.refetch()}
          className="!border-0 !bg-transparent !py-4 !shadow-none"
        />
      ) : customer ? (
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="space-y-4">
          <div className="flex items-center gap-3">
            <Avatar name={customer.name || owner.name} size="lg" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-lg font-bold text-text">{customer.name}</p>
              <p className="truncate text-sm text-muted">{owner.email || '—'}</p>
            </div>
            <StatusBadge status={customer.status} />
          </div>

          <div className="grid gap-3 rounded-2xl border border-border bg-surface p-4 text-sm sm:grid-cols-2">
            <div>
              <p className="text-xs text-muted">Customer ID</p>
              <p className="mt-0.5 break-all font-mono text-xs text-text">{customer.id}</p>
            </div>
            <div>
              <p className="text-xs text-muted">Owner Name</p>
              <p className="mt-0.5 font-medium text-text">{owner.name || '—'}</p>
            </div>
            <div>
              <p className="text-xs text-muted">Created</p>
              <p className="mt-0.5 font-medium text-text">{customer.createdAt ? formatDate(customer.createdAt) : '—'}</p>
            </div>
            <div>
              <p className="text-xs text-muted">Approved</p>
              <p className="mt-0.5 font-medium text-text">{customer.approvedAt ? formatDate(customer.approvedAt) : '—'}</p>
            </div>
          </div>

          {customer.rejectedReason && (
            <AlertPopup variant="error" title="Rejection reason" message={customer.rejectedReason} />
          )}

          <div className="flex justify-end">
            <Button variant="ghost" onClick={onClose}>Close</Button>
          </div>
        </motion.div>
      ) : null}
    </Modal>
  )
}

export function EditCustomerModal({ customer, loading, onClose, onSave }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(nameSchema),
    defaultValues: { name: customer?.name || '' },
  })

  useEffect(() => {
    if (customer) reset({ name: customer.name || '' })
  }, [customer, reset])

  return (
    <Modal open={Boolean(customer)} size="sm" title="Edit Customer" onClose={onClose}>
      <form noValidate className="space-y-4" onSubmit={handleSubmit((vals) => onSave({ id: customer.id, name: vals.name }))}>
        <Input
          label="Customer name"
          required
          disabled={loading}
          error={errors.name?.message}
          {...register('name')}
        />
        <div className="flex justify-end gap-2.5">
          <Button variant="ghost" disabled={loading} onClick={onClose}>Cancel</Button>
          <Button type="submit" loading={loading}>Save</Button>
        </div>
      </form>
    </Modal>
  )
}

export function RejectCustomerModal({ customer, loading, onClose, onReject }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(rejectSchema),
    defaultValues: { reason: '' },
  })

  useEffect(() => {
    if (customer) reset({ reason: '' })
  }, [customer, reset])

  return (
    <Modal open={Boolean(customer)} size="sm" title="Reject Customer" description={customer?.name} onClose={onClose}>
      <form noValidate className="space-y-4" onSubmit={handleSubmit((vals) => onReject({ id: customer.id, reason: vals.reason }))}>
        <Textarea
          label="Rejection reason"
          required
          rows={3}
          disabled={loading}
          placeholder="Explain why this customer is rejected..."
          error={errors.reason?.message}
          {...register('reason')}
        />
        <div className="flex justify-end gap-2.5">
          <Button variant="ghost" disabled={loading} onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="danger" loading={loading}>Reject</Button>
        </div>
      </form>
    </Modal>
  )
}
