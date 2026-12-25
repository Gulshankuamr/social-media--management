import api, { refreshAccessToken, unwrap } from '@/services/axiosInstance'
import { API } from '@/constants/apiEndpoints'

export const login = (body) => unwrap(api.post(API.LOGIN, body))

export const register = (body) =>
  api.post(API.REGISTER, body).then((res) => ({
    status: res.status,
    message: res.data?.message || 'Account created successfully. Please wait for approval, then sign in.',
    data: res.data?.data,
  }))

export const refresh = () => refreshAccessToken()

export const logout = () => api.post(API.LOGOUT)

export const getMe = () => unwrap(api.get(API.ME))

export const getCustomerProfile = () => unwrap(api.get(API.CUSTOMER_PROFILE))

export const updateCustomerProfile = (body) =>
  api.patch(API.CUSTOMER_PROFILE, body).then((res) => ({
    message: res.data?.message || 'Profile updated successfully.',
    data: res.data?.data,
  }))

export const changeCustomerPassword = (body) =>
  api.patch(API.CUSTOMER_PASSWORD, body).then((res) => ({
    message: res.data?.message || 'Password changed successfully.',
    data: res.data?.data,
  }))
