import { discountPercent, isOnSale } from '../discount'

/** La réduction remplace le badge « Promo », qui ferait doublon. */
export default function ProductBadges({ product }) {
  const onSale = isOnSale(product)
  const showBadge = product.badge && !(onSale && product.badge.toLowerCase() === 'promo')

  return (
    <div className="pbadges">
      {onSale && <span className="pbadge pbadge-sale">-{discountPercent(product)}%</span>}
      {showBadge && <span className="pbadge">{product.badge}</span>}
    </div>
  )
}
