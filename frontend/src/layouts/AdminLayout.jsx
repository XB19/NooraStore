import { Link, NavLink, Outlet } from 'react-router-dom'
import { UnreadMessagesProvider, useUnreadMessages } from '@/features/admin/UnreadMessagesContext'
import { useLogout } from '@/features/auth/useLogout'
import FlashMessages from '@/shared/components/FlashMessages'
import Icon from '@/shared/components/Icon'

const LINKS = [
  { to: '/gestion', label: 'Tableau de bord', icon: 'dashboard', end: true },
  { to: '/gestion/produits', label: 'Produits', icon: 'bag' },
  { to: '/gestion/categories', label: 'Catégories', icon: 'grid' },
  { to: '/gestion/commandes', label: 'Commandes', icon: 'truck' },
  { to: '/gestion/messages', label: 'Messages', icon: 'chat', showUnread: true },
]

function Sidebar() {
  const { unreadCount } = useUnreadMessages()
  const logout = useLogout()

  return (
    <aside className="ap-sidebar">
      <div className="brand">
        <Link to="/gestion" className="brand-logo-link">
          <img src="/img/noora-logo.png" alt="Noora Store" className="brand-logo ap-brand-logo" />
        </Link>
        <small>Espace gestion</small>
      </div>
      <nav className="ap-nav">
        {LINKS.map((link) => (
          <NavLink key={link.to} to={link.to} end={link.end} className={({ isActive }) => (isActive ? 'is-active' : undefined)}>
            <Icon name={link.icon} />
            {link.label}
            {link.showUnread && unreadCount > 0 && <span className="ap-count">{unreadCount}</span>}
          </NavLink>
        ))}
      </nav>
      <div className="ap-sidebar-foot">
        <Link to="/">← Retour au site</Link>
        <button type="button" onClick={logout}>Déconnexion</button>
      </div>
    </aside>
  )
}

export default function AdminLayout() {
  return (
    <UnreadMessagesProvider>
      <div className="ap-shell">
        <Sidebar />
        <main className="ap-main">
          <FlashMessages className="ap-flash" />
          <Outlet />
        </main>
      </div>
    </UnreadMessagesProvider>
  )
}
