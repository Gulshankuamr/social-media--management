import api from '@/services/axiosInstance'
import { API } from '@/constants/apiEndpoints'

/* Returns full envelope { data, meta, hasMeta, message } — preserves meta & message. */
export const listCustomers = ({ status, page = 1, limit = 20 } = {}) => {
  const params = { page, limit }
  if (status && status !== 'ALL') params.status = status
  return api.get(API.ADMIN_CUSTOMERS, { params }).then((r) => {
    const rawData = r.data?.data
    const list = Array.isArray(rawData) ? rawData : []
    const hasMeta = Boolean(r.data?.meta && typeof r.data.meta.total === 'number')
    return {
      data: list,
      meta: hasMeta ? r.data.meta : { page, limit, total: list.length },
      hasMeta,
      message: r.data?.message,
    }
  })
}

export const getCustomer = (id) =>
  api.get(API.ADMIN_CUSTOMER(id)).then((r) => r.data?.data ?? null)

export const updateCustomer = ({ id, name }) =>
  api.patch(API.ADMIN_CUSTOMER(id), { name }).then((r) => ({
    data: r.data?.data ?? null,
    message: r.data?.message || 'Customer updated',
  }))

export const approveCustomer = (id) =>
  api.patch(API.ADMIN_CUSTOMER_APPROVE(id)).then((r) => ({
    data: r.data?.data ?? null,
    message: r.data?.message || 'Customer approved',
  }))

export const rejectCustomer = ({ id, reason }) =>
  api.patch(API.ADMIN_CUSTOMER_REJECT(id), { reason }).then((r) => ({
    data: r.data?.data ?? null,
    message: r.data?.message || 'Customer rejected',
  }))

export const updateCustomerStatus = ({ id, status }) =>
  api.patch(API.ADMIN_CUSTOMER_STATUS(id), { status }).then((r) => ({
    data: r.data?.data ?? null,
    message: r.data?.message || 'Status updated',
  }))
