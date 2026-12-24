import api, { isMock, unwrap } from '@/services/axiosInstance'
import { API } from '@/constants'
import { db, fake } from '@/mocks/db'
export const getLogs = () => isMock ? fake(db.logs) : unwrap(api.get(API.LOGS))
