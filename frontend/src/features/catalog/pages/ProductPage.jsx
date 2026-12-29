import { useParams } from 'react-router-dom'
import { useAddToCart } from '@/features/cart/useAddToCart'
import { useFavorites } from '@/features/favorites/FavoritesContext'
import { useToggleFavorite } from '@/features/favorites/useToggleFavorite'
import Icon from '@/shared/components/Icon'
import PageHeader from '@/shared/components/PageHeader'
import PageStatus from '@/shared/components/PageStatus'
import Price from '@/shared/components/Price'
import { useApi } from '@/shared/hooks/useApi'
import { CONTACT, whatsappOrderLink } from '@/shared/utils/contactInfo'
import { formatNumber, formatPrice } from '@/shared/utils/format'
import { IS_SHOWCASE } from '@/showcase/isShowcase'
import { catalogApi } from '../catalogApi'
import { categoryBreadcrumb } from '../categoryBreadcrumb'
import ProductGallery from '../components/ProductGallery'
import ProductGrid from '../components/ProductGrid'

export default function ProductPage() {
  const { slug } = useParams()
  const { data, error } = useApi(() => catalogApi.product(slug), [slug])
  const { isFavorite } = useFavorites()
  const toggleFavorite = useToggleFavorite()
  const addToCart = useAddToCart()

  if (!data) return <PageStatus error={error} />

  const { product, related } = data
  const favorite = isFavorite(product.id)
  return (
    <>
      <PageHeader breadcrumb={[...categoryBreadcrumb(data.breadcrumb), { label: product.name }]} />

      <div className="wrap pd-grid">
        <ProductGallery key={product.id} product={product} />
        <div className="pd-info">
          <h1>{product.name}</h1>
          <div className="pd-price"><Price amount={product.price} oldAmount={product.oldPrice} /></div>
          {product.pricePerMeter && (
            <span className="price-unit">{formatPrice(product.pricePerMeter)} le mètre, pièce de {formatNumber(product.lengthM)} m</span>
          )}
          {product.description && <p className="pd-desc">{product.description}</p>}
          <div className="pd-actions">
            {IS_SHOWCASE ? (
              <a href={whatsappOrderLink(product)} target="_blank" rel="noopener noreferrer" className="btn btn-dark"><Icon name="chat" />Commander sur WhatsApp</a>
            ) : (
              <>
                <button type="button" className="btn btn-dark" onClick={() => addToCart(product)}>Ajouter au panier</button>
                <button type="button" className="btn btn-outline" onClick={() => toggleFavorite(product.id)}>
                  <Icon name="heart" filled={favorite} />{favorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                </button>
              </>
            )}
          </div>
          <ul className="pd-notes">
            <li><Icon name="truck" />Livraison sous 24h à Lomé et environs</li>
            <li><Icon name="card" />Paiement Flooz, T-Money ou carte virtuelle</li>
            <li><Icon name="chat" /><span>Une question ? <a href={CONTACT.whatsappLink} target="_blank" rel="noopener noreferrer">Écrivez-nous sur WhatsApp</a></span></li>
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <section className="home-section">
          <div className="wrap">
            <div className="section-head"><h2>Vous aimerez aussi</h2></div>
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </>
  )
}
