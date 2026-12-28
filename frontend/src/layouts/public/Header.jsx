import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '@/features/auth/AuthContext'
import { useLogout } from '@/features/auth/useLogout'
import { useCart } from '@/features/cart/CartContext'
import { useFavorites } from '@/features/favorites/FavoritesContext'
import Icon from '@/shared/components/Icon'

function SearchBar() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [searchParams] = useSearchParams()
  const currentQuery = pathname === '/catalogue' ? searchParams.get('q') ?? '' : ''
  const [query, setQuery] = useState(currentQuery)

  useEffect(() => setQuery(currentQuery), [currentQuery])

  function handleSubmit(e) {
    e.preventDefault()
    const q = query.trim()
    navigate(q ? `/catalogue?q=${encodeURIComponent(q)}` : '/catalogue')
  }

  return (
    <form className="searchbar" role="search" onSubmit={handleSubmit}>
      <Icon name="search" />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Rechercher"
        placeholder="Rechercher un tissu, une tenue, un accessoire…"
      />
    </form>
  )
}

function Count({ value }) {
  return value > 0 && <span className="head-count">{value}</span>
}

export default function Header() {
  const { user, isAdmin } = useAuth()
  const { cart } = useCart()
  const { count: favoriteCount } = useFavorites()
  const logout = useLogout()

  return (
    <header>
      <div className="inner wrap" style={{ paddingLeft: 0, paddingRight: 0 }}>
        <div className="brand">
          <Link to="/" className="brand-logo-link">
            <img src="/img/noora-logo.png" alt="Noora Store" className="brand-logo" />
          </Link>
        </div>
        <SearchBar />
        <div className="head-actions">
          <Link to="/favoris"><Icon name="heart" />Favoris<Count value={favoriteCount} /></Link>
          <Link to="/panier"><Icon name="bag" />Panier<Count value={cart.itemCount} /></Link>
          {user ? (
            <>
              {isAdmin && <Link to="/gestion">Gestion</Link>}
              <Link to="/mes-commandes">Bonjour, {user.username}</Link>
              <div className="logout-form"><button type="button" onClick={logout}>Déconnexion</button></div>
            </>
          ) : (
            <Link to="/compte/connexion">Connexion</Link>
          )}
          <Link to="/catalogue" className="btn btn-dark">Commander</Link>
        </div>
      </div>
    </header>
  )
}
