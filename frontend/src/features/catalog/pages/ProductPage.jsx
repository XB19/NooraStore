import { useParams } from 'react-router-dom'
import { useAddToCart } from '@/features/cart/useAddToCart'
import { useFavorites } from '@/features/favorites/FavoritesContext'
import { useToggleFavorite } from '@/features/favorites/useToggleFavorite'
import PageHeader from '@/shared/components/PageHeader'
import PageStatus from '@/shared/components/PageStatus'
import { useApi } from '@/shared/hooks/useApi'
import { formatNumber, formatPrice } from '@/shared/utils/format'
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
  return (
    <>
      <PageHeader breadcrumb={[...categoryBreadcrumb(data.breadcrumb), { label: product.name }]} />

      <section className="pdetail">
        <div className="wrap pd-grid">
          <ProductGallery key={product.id} product={product} />
          <div className="pd-info">
            <div className="pcat">{product.categoryName}</div>
            <h1>{product.name}</h1>
            <div className="pd-price">
              {product.oldPrice && <span className="pold">{formatPrice(product.oldPrice)}</span>}
              {formatPrice(product.price)}
            </div>
            {product.pricePerMeter && (
              <div className="pd-sqm">Soit environ {formatPrice(product.pricePerMeter)}/m · pièce de {formatNumber(product.lengthM)} m</div>
            )}
            {product.description && <p className="pd-desc">{product.description}</p>}
            <div className="pd-actions">
              <button type="button" className="btn btn-dark" onClick={() => addToCart(product)}>Ajouter au panier</button>
            </div>
            <div className="pd-actions">
              <button type="button" className="btn btn-outline" onClick={() => toggleFavorite(product.id)}>
                {isFavorite(product.id) ? '♥ Retirer des favoris' : '♡ Ajouter aux favoris'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="products">
          <div className="wrap">
            <div className="shead"><div><span className="kicker">Vous aimerez aussi</span><h2>Produits similaires</h2></div></div>
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </>
  )
}
