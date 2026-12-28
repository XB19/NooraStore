import { Link } from 'react-router-dom'
import ProductGrid from '@/features/catalog/components/ProductGrid'
import Icon from '@/shared/components/Icon'

export default function BestSellersSection({ products }) {
  return (
    <section className="products">
      <div className="wrap">
        <div className="shead">
          <div><span className="kicker">Catalogue</span><h2>Nos meilleures ventes</h2></div>
          <Link to="/catalogue" className="more">Tout le catalogue <Icon name="arrowRight" size={14} /></Link>
        </div>
        <ProductGrid products={products} emptyMessage="Le catalogue est en cours de préparation, revenez bientôt." />
      </div>
    </section>
  )
}
