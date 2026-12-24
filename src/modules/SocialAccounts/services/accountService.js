import api, { isMock, unwrap } from '@/services/axiosInstance'
import { API, PLATFORMS } from '@/constants'
import { db, fake } from '@/mocks/db'
export const getAccounts = () => isMock ? fake(db.accounts) : unwrap(api.get(API.ACCOUNTS))
export const connectAccount = (platform) => {
  if (!isMock) return unwrap(api.post(API.CONNECT(platform)))
  db.accounts.push({ id: crypto.randomUUID(), platform, name: `Demo ${PLATFORMS[platform]}`, status: 'connected' })
  return fake({})
}
export const disconnectAccount = (id) => {
  if (!isMock) return unwrap(api.delete(API.ACCOUNT(id)))
  db.accounts = db.accounts.filter((a) => a.id !== id)
  return fake({})
}
