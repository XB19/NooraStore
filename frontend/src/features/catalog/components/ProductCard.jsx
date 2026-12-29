import { Link } from 'react-router-dom'
import { useAddToCart } from '@/features/cart/useAddToCart'
import { useFavorites } from '@/features/favorites/FavoritesContext'
import { useToggleFavorite } from '@/features/favorites/useToggleFavorite'
import Icon from '@/shared/components/Icon'
import Price from '@/shared/components/Price'
import { whatsappOrderLink } from '@/shared/utils/contactInfo'
import { formatPrice } from '@/shared/utils/format'
import { IS_SHOWCASE } from '@/showcase/isShowcase'
import ProductBadges from './ProductBadges'

export default function ProductCard({ product }) {
  const { isFavorite } = useFavorites()
  const toggleFavorite = useToggleFavorite()
  const addToCart = useAddToCart()

  const favorite = isFavorite(product.id)
  const favoriteLabel = favorite ? 'Retirer des favoris' : 'Ajouter aux favoris'
  const path = `/produit/${product.slug}`

  return (
    <article className="pcard">
      <div className="pthumb">
        <Link to={path} tabIndex={-1} aria-hidden="true">{product.imageUrl && <img src={product.imageUrl} alt="" loading="lazy" />}</Link>
        <ProductBadges product={product} />
        {!IS_SHOWCASE && (
          <button type="button" className={favorite ? 'pfav is-active' : 'pfav'} title={favoriteLabel} aria-label={`${favoriteLabel} : ${product.name}`} onClick={() => toggleFavorite(product.id)}>
            <Icon name="heart" filled={favorite} />
          </button>
        )}
      </div>
      <div className="pinfo">
        <h3><Link to={path}>{product.name}</Link></h3>
        <div>
          <Price amount={product.price} oldAmount={product.oldPrice} />
          {product.pricePerMeter && <span className="price-unit">{formatPrice(product.pricePerMeter)} le mètre</span>}
        </div>
        {IS_SHOWCASE ? (
          <a className="padd" href={whatsappOrderLink(product)} target="_blank" rel="noopener noreferrer" title="Commander sur WhatsApp" aria-label={`Commander sur WhatsApp : ${product.name}`}>
            <Icon name="chat" />
          </a>
        ) : (
          <button type="button" className="padd" title="Ajouter au panier" aria-label={`Ajouter au panier : ${product.name}`} onClick={() => addToCart(product)}>
            <Icon name="bag" />
          </button>
        )}
      </div>
    </article>
  )
}
