import { formatPrice } from '@/shared/utils/format'

export default function Price({ amount, oldAmount }) {
  return (
    <span className="price">
      {formatPrice(amount)}
      {oldAmount > amount && <s className="price-old">{formatPrice(oldAmount)}</s>}
    </span>
  )
}
