import { useCallback, useEffect, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { AuthContext } from './useAuth'
import { tokenStorage } from './tokenStorage'
import * as service from './authService'
import { ROLES, isKnownRole } from '@/constants/roleAccess'
import { Loader } from '@/shared/ui'

async function rebuildUserFromSession() {
  const me = await service.getMe()
  const role = me?.isSuperAdmin ? ROLES.SUPER_ADMIN : ROLES.OWNER

  if (role === ROLES.SUPER_ADMIN) {
    return {
      id: me?.userId ?? null,
      name: 'Super Admin',
      email: '',
      role: ROLES.SUPER_ADMIN,
      organizationId: me?.organizationId ?? null,
    }
  }

  try {
    const profile = await service.getCustomerProfile()
    return {
      id: profile?.id ?? me?.userId ?? null,
      name: profile?.name ?? 'Customer',
      email: profile?.email ?? '',
      role: ROLES.OWNER,
      organizationId: me?.organizationId ?? null,
      createdAt: profile?.createdAt ?? null,
    }
  } catch {
    return {
      id: me?.userId ?? null,
      name: 'Customer',
      email: '',
      role: ROLES.OWNER,
      organizationId: me?.organizationId ?? null,
    }
  }
}

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const token = tokenStorage.getToken()
    const saved = tokenStorage.getUser()
    return token && saved && isKnownRole(saved.role) ? saved : null
  })
  const [initializing, setInitializing] = useState(() => !tokenStorage.getToken())
  const queryClient = useQueryClient()

  const clearSession = useCallback(() => {
    tokenStorage.clear()
    queryClient.clear()
    setUser(null)
  }, [queryClient])

  useEffect(() => {
    if (tokenStorage.getToken()) {
      const saved = tokenStorage.getUser()
      if (!saved) {
        rebuildUserFromSession()
          .then((rebuilt) => {
            tokenStorage.setUser(rebuilt)
            setUser(rebuilt)
          })
          .catch(() => clearSession())
          .finally(() => setInitializing(false))
      } else {
        setInitializing(false)
      }
      return
    }

    let cancelled = false
    service
      .refresh()
      .then(async (data) => {
        if (cancelled) return
        let nextUser = data?.user
        if (!nextUser) {
          nextUser = await rebuildUserFromSession()
        }
        if (cancelled) return
        if (!isKnownRole(nextUser?.role)) {
          clearSession()
          return
        }
        tokenStorage.setUser(nextUser)
        setUser(nextUser)
      })
      .catch(() => {
        if (!cancelled) clearSession()
      })
      .finally(() => {
        if (!cancelled) setInitializing(false)
      })

    return () => {
      cancelled = true
    }
  }, [clearSession])

  const login = async (body) => {
    const data = await service.login(body)
    const accessToken = data?.accessToken
    const nextUser = data?.user

    if (!accessToken || !nextUser) {
      throw new Error('Invalid login response from server.')
    }
    if (!isKnownRole(nextUser.role)) {
      clearSession()
      throw new Error('Your account role does not have access.')
    }

    tokenStorage.setToken(accessToken)
    tokenStorage.setUser(nextUser)
    setUser(nextUser)
    return nextUser
  }

  const register = async (body) => {
    return service.register(body)
  }

  const logout = async () => {
    try {
      await service.logout()
    } catch {
      // Always clear local session even if server logout fails
    } finally {
      clearSession()
    }
  }

  const updateUser = useCallback((patch) => {
    setUser((prev) => {
      if (!prev) return prev
      const next = { ...prev, ...patch }
      tokenStorage.setUser(next)
      return next
    })
  }, [])

  if (initializing) {
    return (
      <div className="grid min-h-screen place-items-center bg-background">
        <Loader size="lg" label="Restoring session..." />
      </div>
    )
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateUser, initializing }}>
      {children}
    </AuthContext.Provider>
  )
}
