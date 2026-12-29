import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '@/shared/components/Icon'
import PageHeader from '@/shared/components/PageHeader'
import PageStatus from '@/shared/components/PageStatus'
import { useFlash } from '@/shared/context/FlashContext'
import { formatPrice, pluralize } from '@/shared/utils/format'
import { useCart } from '../CartContext'

function CartRow({ item }) {
  const { updateQuantity, removeItem } = useCart()
  const { addFlash } = useFlash()
  const [quantity, setQuantity] = useState(item.quantity)
  const productPath = `/produit/${item.slug}`

  useEffect(() => setQuantity(item.quantity), [item.quantity])

  async function run(action) {
    try {
      await action()
    } catch (error) {
      addFlash(error.fieldErrors.quantity ?? error.message, 'error')
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    run(() => updateQuantity(item.id, Number(quantity)))
  }

  return (
    <div className="cart-row">
      <Link to={productPath} className="cart-thumb">
        {item.imageUrl && <img src={item.imageUrl} alt={item.name} />}
      </Link>
      <div className="cart-row-info">
        <Link to={productPath} className="cart-row-name">{item.name}</Link>
        <span className="cart-row-cat">{item.categoryName}</span>
      </div>
      <form className="cart-qty" onSubmit={handleSubmit}>
        <input type="number" min="1" max="99" required aria-label="Quantité" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
        <button type="submit" className="btn btn-outline">Mettre à jour</button>
      </form>
      <span className="cart-row-price">{formatPrice(item.subtotal)}</span>
      <button type="button" className="cart-remove" title="Retirer" aria-label={`Retirer ${item.name}`} onClick={() => run(() => removeItem(item.id))}>
        <Icon name="close" />
      </button>
    </div>
  )
}

export default function CartPage() {
  const { cart, loaded, error } = useCart()

  if (!loaded) return <PageStatus error={error} />

  return (
    <>
      <PageHeader title="Mon panier" breadcrumb={[{ label: 'Mon panier' }]} count={pluralize(cart.itemCount, 'article')} />
      <div className="wrap">
        {cart.items.length > 0 ? (
          <div className="split">
            <div>{cart.items.map((item) => <CartRow key={item.id} item={item} />)}</div>
            <div className="checkout-summary">
              <h2>Récapitulatif</h2>
              <div className="checkout-line"><span>Livraison</span><span>à convenir par téléphone</span></div>
              <div className="checkout-line checkout-total"><span>Total</span><span className="cart-total">{formatPrice(cart.total)}</span></div>
              <Link to="/commander" className="btn btn-dark">Passer la commande</Link>
              <Link to="/catalogue" className="btn btn-outline">Continuer mes achats</Link>
            </div>
          </div>
        ) : (
          <div className="empty">
            <p>Votre panier est vide pour le moment.</p>
            <Link to="/catalogue" className="btn btn-dark">Voir le catalogue</Link>
          </div>
        )}
      </div>
    </>
  )
}
