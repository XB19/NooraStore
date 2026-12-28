import { Link } from 'react-router-dom'

const MENUS = [
  {
    label: 'Tissus',
    to: '/tissus',
    columns: [
      { title: 'Familles', items: ['Wax hollandais', 'Bazin riche', 'Kenté tissé', 'Indigo & batik'] },
      { title: 'Par usage', items: ['Cérémonie', 'Tenue de bureau', 'Broderie sur-mesure', 'Le rouleau (6 yards)'] },
    ],
  },
  {
    label: 'Vêtements',
    to: '/vetements',
    columns: [
      { title: 'Femme', to: '/vetements-femme', items: ['Robes', 'Ensembles', 'Tenues tradi-couture'] },
      { title: 'Homme', to: '/vetements-homme', items: ['Chemises & boubous', 'Costumes', 'Sur-mesure atelier'] },
      { title: 'Enfants', to: '/vetements-enfants', items: ['Ensembles garçon', 'Robes fillette', 'Tenues cérémonie'] },
    ],
  },
  {
    label: 'Accessoires',
    to: '/accessoires',
    columns: [
      { title: 'Porter', items: ['Sacs', 'Bijoux', 'Foulards'] },
      { title: 'Maison', items: ['Coussins', 'Chutes de tissu'] },
    ],
  },
]

export default function MegaNav() {
  return (
    <nav className="catnav" aria-label="Catégories">
      <ul className="top">
        {MENUS.map((menu) => (
          <li key={menu.to}>
            <Link to={menu.to}>{menu.label}</Link>
            <div className="mega">
              {menu.columns.map((column) => (
                <div className="mega-col" key={column.title}>
                  <h5>{column.to ? <Link to={column.to}>{column.title}</Link> : column.title}</h5>
                  <ul>{column.items.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
              ))}
            </div>
          </li>
        ))}
        <li><Link to="/#promos" style={{ color: 'var(--rust-2)' }}>Promotions</Link></li>
        <li><Link to="/mes-commandes">Suivi de commande</Link></li>
        <li><Link to="/#contact">Contact</Link></li>
      </ul>
    </nav>
  )
}
