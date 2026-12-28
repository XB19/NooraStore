import { Link } from 'react-router-dom'
import Icon from '@/shared/components/Icon'

const FOR_CUSTOMERS = [
  'Suivi de commande en temps réel, du panier à la livraison',
  'Paiement Flooz, T-Money ou carte virtuelle, sans frais cachés',
  'Facture automatique envoyée par email ou WhatsApp',
]

const FOR_THE_SHOP = [
  'Stocks de tissus, tailles et coloris suivis en temps réel',
  'Facturation générée à chaque vente, en ligne ou en boutique',
  "Livraison organisée et suivie jusqu'à la porte du client",
]

function CheckList({ items }) {
  return <ul>{items.map((item) => <li key={item}><Icon name="check" /> {item}</li>)}</ul>
}

export default function CommitmentsSection() {
  return (
    <section className="commit">
      <div className="wrap commit-grid">
        <div className="commit-card">
          <span className="eyebrow">Pour vous</span>
          <h3>Acheter chez Noora, en toute confiance.</h3>
          <CheckList items={FOR_CUSTOMERS} />
          <Link to="/#categories" className="btn btn-outline">Découvrir la boutique</Link>
        </div>
        <div className="commit-card dark">
          <span className="eyebrow">Côté atelier</span>
          <h3>Une boutique pilotée comme un vrai commerce.</h3>
          <CheckList items={FOR_THE_SHOP} />
          <Link to="/#contact" className="btn btn-cream">Nous contacter</Link>
        </div>
      </div>
    </section>
  )
}
