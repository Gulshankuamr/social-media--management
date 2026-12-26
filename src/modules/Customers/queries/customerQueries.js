import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { notify } from '@/shared/ui'
import { getApiErrorMessage } from '@/services/axiosInstance'
import * as service from '../services/customerService'

export const CUSTOMERS_KEY = ['admin-customers']

export const useCustomers = ({ status = 'ALL', page = 1, limit = 20, enabled = true } = {}) =>
  useQuery({
    queryKey: [...CUSTOMERS_KEY, { status, page, limit }],
    queryFn: () => service.listCustomers({ status, page, limit }),
    placeholderData: (prev) => prev,
    enabled,
  })

export const useCustomerCount = (status = 'ALL', enabled = true) =>
  useQuery({
    queryKey: [...CUSTOMERS_KEY, 'count', status],
    queryFn: () => service.listCustomers({ status, page: 1, limit: 1 }),
    enabled,
    select: (res) => ({
      total: res?.meta?.total ?? 0,
      hasMeta: Boolean(res?.hasMeta),
    }),
  })

export const usePendingCount = (enabled = true) =>
  useQuery({
    queryKey: [...CUSTOMERS_KEY, 'pending-count'],
    queryFn: () => service.listCustomers({ status: 'PENDING', page: 1, limit: 1 }),
    enabled,
    select: (res) => res?.meta?.total ?? 0,
  })

export const useCustomerDetail = (id) =>
  useQuery({
    queryKey: [...CUSTOMERS_KEY, 'detail', id],
    queryFn: () => service.getCustomer(id),
    enabled: Boolean(id),
  })

function useCustomerMutation(mutationFn, fallbackError) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn,
    onSuccess: (res) => {
      if (res?.message) notify.success(res.message)
      qc.invalidateQueries({ queryKey: CUSTOMERS_KEY })
    },
    onError: (error) => {
      notify.error(getApiErrorMessage(error, fallbackError))
      qc.invalidateQueries({ queryKey: CUSTOMERS_KEY })
    },
  })
}

export const useUpdateCustomer = () => useCustomerMutation(service.updateCustomer, 'Could not update customer')
export const useApproveCustomer = () => useCustomerMutation(service.approveCustomer, 'Could not approve customer')
export const useRejectCustomer = () => useCustomerMutation(service.rejectCustomer, 'Could not reject customer')
export const useUpdateCustomerStatus = () => useCustomerMutation(service.updateCustomerStatus, 'Could not update status')
