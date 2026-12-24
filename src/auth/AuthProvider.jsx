import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { AuthContext } from './useAuth'
import * as service from './authService'

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() => (localStorage.getItem('token') ? JSON.parse(localStorage.getItem('user')) : null))
  const queryClient = useQueryClient()

  const start = ({ token, user }) => {
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(user))
    setUser(user)
  }
  const login = async (body) => start(await service.login(body))
  const register = async (body) => {
    const data = await service.register(body)
    if (data?.token) start(data)
    else toast.success('Account created. Wait for approval, then sign in.')
  }
  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    queryClient.clear()
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>
}