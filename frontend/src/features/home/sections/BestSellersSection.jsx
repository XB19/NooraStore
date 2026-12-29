import { Link } from 'react-router-dom'
import ProductGrid from '@/features/catalog/components/ProductGrid'
import Icon from '@/shared/components/Icon'

const PRODUCTS_SHOWN = 4 // une rangée complète

export default function BestSellersSection({ products }) {
  return (
    <section className="home-section">
      <div className="wrap">
        <div className="section-head">
          <h2>Nos meilleures ventes</h2>
          <Link to="/catalogue" className="section-more">Tout le catalogue <Icon name="arrowRight" size={16} /></Link>
        </div>
        <ProductGrid products={products.slice(0, PRODUCTS_SHOWN)} emptyMessage="Le catalogue est en cours de préparation, revenez bientôt." />
      </div>
    </section>
  )
}
