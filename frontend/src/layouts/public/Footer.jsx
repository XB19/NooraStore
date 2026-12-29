import { Link } from 'react-router-dom'
import { CONTACT } from '@/shared/utils/contactInfo'
import { IS_SHOWCASE } from '@/showcase/isShowcase'

const LINK_GROUPS = [
  {
    title: 'Boutique',
    links: [
      { label: 'Tissus', to: '/tissus' },
      { label: 'Vêtements femme', to: '/vetements-femme' },
      { label: 'Vêtements homme', to: '/vetements-homme' },
      { label: 'Vêtements enfants', to: '/vetements-enfants' },
      { label: 'Accessoires', to: '/accessoires' },
    ],
  },
  !IS_SHOWCASE && {
    title: 'Mon compte',
    links: [
      { label: 'Suivi de commande', to: '/mes-commandes' },
      { label: 'Panier', to: '/panier' },
      { label: 'Favoris', to: '/favoris' },
    ],
  },
].filter(Boolean)

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-about">
            <img src="/img/noora-logo.png" alt="" className="brand-logo" />
            <p>Boutique de tissus, vêtements et accessoires, en ligne et à Lomé.</p>
          </div>
          {LINK_GROUPS.map((group) => (
            <div key={group.title}>
              <h2>{group.title}</h2>
              <ul>{group.links.map((link) => <li key={link.to}><Link to={link.to}>{link.label}</Link></li>)}</ul>
            </div>
          ))}
          <div>
            <h2>Contact</h2>
            <ul>
              <li><a href={CONTACT.phoneLink}>{CONTACT.phone}</a></li>
              <li><a href={CONTACT.whatsappLink} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><a href={CONTACT.emailLink}>{CONTACT.email}</a></li>
              <li>Lomé, Togo</li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} Noora Store. Tous droits réservés.</span>
          <span>Flooz, T-Money, carte virtuelle Noora</span>
        </div>
      </div>
    </footer>
  )
}
