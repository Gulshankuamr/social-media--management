const TOKEN_KEY = 'smms_access_token'
const USER_KEY = 'smms_user'

export const tokenStorage = {
  getToken: () => {
    try {
      return sessionStorage.getItem(TOKEN_KEY)
    } catch {
      return null
    }
  },
  setToken: (token) => {
    try {
      if (token) sessionStorage.setItem(TOKEN_KEY, token)
      else sessionStorage.removeItem(TOKEN_KEY)
    } catch {
      // Ignore storage errors
    }
  },
  getUser: () => {
    try {
      const raw = sessionStorage.getItem(USER_KEY)
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  },
  setUser: (user) => {
    try {
      if (user) sessionStorage.setItem(USER_KEY, JSON.stringify(user))
      else sessionStorage.removeItem(USER_KEY)
    } catch {
      // Ignore storage errors
    }
  },
  clear: () => {
    try {
      sessionStorage.removeItem(TOKEN_KEY)
      sessionStorage.removeItem(USER_KEY)
    } catch {
      // Ignore storage errors
    }
  },
}
