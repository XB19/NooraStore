import { formatPrice } from '@/shared/utils/format'

/** lines : [{ id, name, quantity, subtotal }] */
export default function OrderSummary({ title, lines, total }) {
  return (
    <div className="checkout-summary">
      {title && <h3>{title}</h3>}
      {lines.map((line) => (
        <div className="checkout-line" key={line.id}>
          <span>{line.quantity} × {line.name}</span>
          <span>{formatPrice(line.subtotal)}</span>
        </div>
      ))}
      <div className="checkout-line checkout-total"><span>Total</span><span>{formatPrice(total)}</span></div>
    </div>
  )
}
