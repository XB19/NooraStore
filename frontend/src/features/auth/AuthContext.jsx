import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { setUnauthorizedHandler } from '@/shared/api/client'
import { IS_SHOWCASE } from '@/showcase/isShowcase'
import { authApi } from './authApi'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(!IS_SHOWCASE)

  useEffect(() => {
    if (IS_SHOWCASE) return
    setUnauthorizedHandler(() => setUser(null))
    authApi.me()
      .then(setUser, () => setUser(null))
      .finally(() => setLoading(false))
  }, [])

  const value = useMemo(() => ({
    user,
    loading,
    isAdmin: user?.role === 'ADMIN',
    login: async (credentials) => setUser(await authApi.login(credentials)),
    register: async (account) => setUser(await authApi.register(account)),
    logout: async () => {
      await authApi.logout()
      setUser(null)
    },
  }), [user, loading])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
