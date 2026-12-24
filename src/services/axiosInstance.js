import axios from 'axios'
export const isMock = import.meta.env.VITE_USE_MOCK !== 'false'
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL, timeout: 30000 })
api.interceptors.request.use((c) => {
  const token = localStorage.getItem('token')
  if (token) c.headers.Authorization = `Bearer ${token}`
  return c
})
api.interceptors.response.use((r) => r, (e) => {
  if (e.response?.status === 401 && !e.config.url.includes('/auth/login')) {
    localStorage.removeItem('token'); localStorage.removeItem('user'); window.location.replace('/login')
  }
  return Promise.reject(e)
})
/* Backend response: { success, message, data } */
export const unwrap = (p) => p.then((r) => r.data.data)
export default api
