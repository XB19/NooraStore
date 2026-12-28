import { Link } from 'react-router-dom'

/** items : [{ label, to? }] — sans `to`, l'élément n'est pas cliquable. */
export default function Breadcrumb({ items }) {
  return (
    <nav className="crumb" aria-label="Fil d'Ariane">
      <Link to="/">Accueil</Link>
      {items.map((item) => (
        <span key={item.label}>
          <span className="sep">/</span>
          {item.to ? <Link to={item.to}>{item.label}</Link> : <span>{item.label}</span>}
        </span>
      ))}
    </nav>
  )
}
