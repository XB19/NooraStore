import { Link } from 'react-router-dom'
import { useAddToCart } from '@/features/cart/useAddToCart'
import { useFavorites } from '@/features/favorites/FavoritesContext'
import { useToggleFavorite } from '@/features/favorites/useToggleFavorite'
import Icon from '@/shared/components/Icon'
import { formatPrice } from '@/shared/utils/format'

export default function ProductCard({ product }) {
  const { isFavorite } = useFavorites()
  const toggleFavorite = useToggleFavorite()
  const addToCart = useAddToCart()

  const favorite = isFavorite(product.id)
  const favoriteLabel = favorite ? 'Retirer des favoris' : 'Ajouter aux favoris'
  const path = `/produit/${product.slug}`

  return (
    <div className="pcard">
      <div className="pthumb">
        <Link to={path}>{product.imageUrl && <img src={product.imageUrl} alt={product.name} loading="lazy" />}</Link>
        {product.badge && <span className="pbadge">{product.badge}</span>}
        <div className="pfav-form">
          <button type="button" className={favorite ? 'pfav is-active' : 'pfav'} title={favoriteLabel} aria-label={favoriteLabel} onClick={() => toggleFavorite(product.id)}>
            <Icon name="heart" filled={favorite} />
          </button>
        </div>
      </div>
      <div className="pinfo">
        <div className="pcat">{product.categoryName}</div>
        <h4><Link to={path}>{product.name}</Link></h4>
        {product.pricePerMeter && <div className="psqm">≈ {formatPrice(product.pricePerMeter)}/m</div>}
        <div className="prow">
          <span className="pprice">
            {product.oldPrice && <span className="pold">{formatPrice(product.oldPrice)}</span>}
            {formatPrice(product.price)}
          </span>
          <button type="button" className="padd" title="Ajouter au panier" aria-label={`Ajouter ${product.name} au panier`} onClick={() => addToCart(product)}>
            <Icon name="plus" size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}
