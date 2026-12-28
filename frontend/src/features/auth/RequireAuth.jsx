import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext'
import { loginPath } from './loginRedirect'

/** Protège des routes. Le contrôle réel est fait par l'API : ceci n'est que du confort de navigation. */
export default function RequireAuth({ adminOnly = false }) {
  const { user, loading, isAdmin } = useAuth()
  const { pathname, search } = useLocation()

  if (loading) return null
  if (!user) return <Navigate to={loginPath(pathname + search)} replace />
  if (adminOnly && !isAdmin) return <Navigate to="/" replace />
  return <Outlet />
}
