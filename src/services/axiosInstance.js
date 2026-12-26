import axios from 'axios'
import { API } from '@/constants/apiEndpoints'
import { tokenStorage } from './../auth/tokenStorage'
import { getServerMessage } from '@/utils/serverErrors'

export const isMock = import.meta.env.VITE_USE_MOCK !== 'false'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/v1'

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  withCredentials: true,
})

const NO_REFRESH_PATHS = [API.LOGIN, API.REGISTER, API.REFRESH, API.LOGOUT, API.CUSTOMER_PASSWORD]

const shouldSkipRefresh = (url = '') => NO_REFRESH_PATHS.some((path) => url.includes(path))

let refreshPromise = null

export async function refreshAccessToken() {
  if (!refreshPromise) {
    refreshPromise = api
      .post(API.REFRESH, {})
      .then((res) => {
        const data = res.data?.data ?? res.data
        const newToken = data?.accessToken
        if (!newToken) throw new Error('Refresh response missing accessToken')
        tokenStorage.setToken(newToken)
        return data
      })
      .finally(() => {
        refreshPromise = null
      })
  }
  return refreshPromise
}

api.interceptors.request.use((config) => {
  const token = tokenStorage.getToken()
  if (token) {
    config.headers = config.headers || {}
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config
    const status = error.response?.status

    if (status !== 401 || !original || original._retry || shouldSkipRefresh(original.url)) {
      return Promise.reject(error)
    }

    original._retry = true
    try {
      const refreshed = await refreshAccessToken()
      original.headers = original.headers || {}
      original.headers.Authorization = `Bearer ${refreshed.accessToken}`
      return api(original)
    } catch (refreshError) {
      tokenStorage.clear()
      if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
        window.location.replace('/login')
      }
      return Promise.reject(refreshError)
    }
  },
)

/* Extract data payload safely */
export const unwrap = (p) => p.then((r) => r.data?.data ?? r.data)

/* Re-export unified backend message helper */
export const getApiErrorMessage = getServerMessage

export default api
