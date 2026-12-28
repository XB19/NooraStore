import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext'
import { loginPath } from './loginRedirect'

/** Enveloppe une action réservée aux connectés : un visiteur est envoyé vers la connexion. */
export function useRequireLogin() {
  const { user } = useAuth()
  const { pathname, search } = useLocation()
  const navigate = useNavigate()

  return (action) => (user ? action() : navigate(loginPath(pathname + search)))
}
