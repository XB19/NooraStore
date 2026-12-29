import { Link, NavLink } from 'react-router-dom'

const search = (query) => `/catalogue?q=${encodeURIComponent(query)}`

const MENUS = [
  {
    label: 'Tissus',
    to: '/tissus',
    links: [
      { label: 'Wax', to: search('wax') },
      { label: 'Bazin', to: search('bazin') },
      { label: 'Kenté', to: search('kenté') },
      { label: 'Batik', to: search('batik') },
    ],
  },
  {
    label: 'Vêtements',
    to: '/vetements',
    links: [
      { label: 'Femme', to: '/vetements-femme' },
      { label: 'Homme', to: '/vetements-homme' },
      { label: 'Enfants', to: '/vetements-enfants' },
    ],
  },
  { label: 'Accessoires', to: '/accessoires' },
]

export default function MainNav() {
  return (
    <nav className="site-nav" aria-label="Navigation principale">
      <ul>
        {MENUS.map((menu) => (
          <li key={menu.to}>
            <NavLink to={menu.to} className={({ isActive }) => (isActive ? 'is-active' : undefined)}>{menu.label}</NavLink>
            {menu.links && (
              <ul className="site-menu">
                {menu.links.map((link) => <li key={link.to}><Link to={link.to}>{link.label}</Link></li>)}
              </ul>
            )}
          </li>
        ))}
        <li><Link to="/catalogue?promo=1" className="nav-promo">Promotions</Link></li>
        <li><Link to="/#atelier">Sur-mesure</Link></li>
        <li><Link to="/#contact">Contact</Link></li>
      </ul>
    </nav>
  )
}
