import api, { isMock, unwrap } from '@/services/axiosInstance'
import { API } from '@/constants'
import { db, fake } from '@/mocks/db'
export const getUsers = () => isMock ? fake(db.users) : unwrap(api.get(API.USERS))
export const addUser = (body) => {
  if (!isMock) return unwrap(api.post(API.USERS, body))
  db.users.push({ id: crypto.randomUUID(), ...body })
  return fake({})
}
