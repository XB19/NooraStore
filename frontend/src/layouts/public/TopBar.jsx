import { Link } from 'react-router-dom'
import { useAuth } from '@/features/auth/AuthContext'
import { useLogout } from '@/features/auth/useLogout'

export default function TopBar() {
  const { user, isAdmin } = useAuth()
  const logout = useLogout()

  return (
    <div className="topbar">
      <div className="wrap">
        <p>Livraison sous 24h à Lomé. Paiement Flooz, T-Money ou carte virtuelle.</p>
        {user && (
          <div className="topbar-account">
            <Link to="/mes-commandes">Bonjour, {user.username}</Link>
            {isAdmin && <Link to="/gestion">Gestion</Link>}
            <button type="button" onClick={logout}>Déconnexion</button>
          </div>
        )}
      </div>
    </div>
  )
}
