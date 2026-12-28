import { Link } from 'react-router-dom'
import { CONTACT } from '@/shared/utils/contactInfo'

const LINK_GROUPS = [
  {
    title: 'Boutique',
    links: [
      { label: 'Tissus', to: '/tissus' },
      { label: 'Vêtements homme', to: '/vetements-homme' },
      { label: 'Vêtements femme', to: '/vetements-femme' },
      { label: 'Vêtements enfants', to: '/vetements-enfants' },
      { label: 'Accessoires', to: '/accessoires' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Suivi de commande', to: '/mes-commandes' },
      { label: 'Panier', to: '/panier' },
      { label: 'Favoris', to: '/favoris' },
      { label: 'Carte virtuelle', to: '/#cardapp' },
    ],
  },
]

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <p className="foot-tagline">« Noora » — un fil qui relie le tissu, le geste et la personne qui le porte.</p>
        <div className="foot-grid">
          <div>
            <div className="brand" style={{ marginBottom: 14 }}>
              <img src="/img/noora-logo.png" alt="Noora Store" className="brand-logo brand-logo-footer" />
            </div>
            <p style={{ fontSize: 13, maxWidth: 260, opacity: 0.8 }}>
              Boutique de tissus, vêtements (homme, femme, enfants) et accessoires, en ligne et à Lomé.
            </p>
            <div className="foot-mm">
              <span className="mm-pill">Flooz</span>
              <span className="mm-pill">T-Money</span>
              <span className="mm-pill">Carte virtuelle</span>
            </div>
          </div>
          {LINK_GROUPS.map((group) => (
            <div key={group.title}>
              <h5>{group.title}</h5>
              <ul>{group.links.map((link) => <li key={link.to}><Link to={link.to}>{link.label}</Link></li>)}</ul>
            </div>
          ))}
          <div>
            <h5>Contact</h5>
            <ul>
              <li><a href={CONTACT.phoneLink}>{CONTACT.phone}</a></li>
              <li><a href={CONTACT.whatsappLink} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><a href={CONTACT.emailLink}>{CONTACT.email}</a></li>
              <li>Lomé, Togo</li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} Noora Store — Tous droits réservés.</span>
        </div>
      </div>
    </footer>
  )
}
