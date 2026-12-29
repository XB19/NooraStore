import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '@/features/auth/AuthContext'
import { useCart } from '@/features/cart/CartContext'
import { useFavorites } from '@/features/favorites/FavoritesContext'
import Icon from '@/shared/components/Icon'
import MainNav from './MainNav'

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
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Rechercher un produit"
        placeholder="Rechercher…"
      />
      <button type="submit" aria-label="Lancer la recherche"><Icon name="search" /></button>
    </form>
  )
}

function HeaderAction({ to, icon, label, count = 0 }) {
  return (
    <Link to={to} className="head-action">
      <Icon name={icon} />
      {label}
      {count > 0 && <span className="head-count">{count}</span>}
    </Link>
  )
}

export default function Header() {
  const { user } = useAuth()
  const { cart } = useCart()
  const { count: favoriteCount } = useFavorites()

  return (
    <header className="site-header">
      <div className="wrap">
        <Link to="/"><img src="/img/noora-logo.png" alt="Noora Store, accueil" className="brand-logo" /></Link>
        <MainNav />
        <SearchBar />
        <div className="head-actions">
          <HeaderAction to={user ? '/mes-commandes' : '/compte/connexion'} icon="user" label={user ? 'Commandes' : 'Connexion'} />
          <HeaderAction to="/favoris" icon="heart" label="Favoris" count={favoriteCount} />
          <HeaderAction to="/panier" icon="bag" label="Panier" count={cart.itemCount} />
        </div>
      </div>
    </header>
  )
}
