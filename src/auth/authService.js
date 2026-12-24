import api, { isMock, unwrap } from '@/services/axiosInstance'
import { API } from '@/constants'
import { fake } from '@/mocks/db'

export const login = (body) =>
  isMock ? fake({ token: 'demo-token', user: { name: 'Admin', email: body.email } }) : unwrap(api.post(API.LOGIN, body))

export const register = (body) =>
  isMock ? fake({ token: 'demo-token', user: { name: body.name, email: body.email } }) : unwrap(api.post(API.REGISTER, body))