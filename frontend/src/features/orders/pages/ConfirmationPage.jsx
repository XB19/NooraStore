import { Link, useParams } from 'react-router-dom'
import PageStatus from '@/shared/components/PageStatus'
import { useApi } from '@/shared/hooks/useApi'
import { formatPrice } from '@/shared/utils/format'
import OrderSummary from '../OrderSummary'
import { ordersApi } from '../ordersApi'

export default function ConfirmationPage() {
  const { orderId } = useParams()
  const { data: order, error } = useApi(() => ordersApi.get(orderId), [orderId])

  if (!order) return <PageStatus error={error} />

  return (
    <section className="confirmpage">
      <div className="wrap">
        <div className="authcard" style={{ maxWidth: 520, textAlign: 'center' }}>
          <span className="eyebrow">Commande #{order.id}</span>
          <h1>Merci, {order.fullName} !</h1>
          <p style={{ color: 'var(--ink-soft)', margin: '14px 0 22px' }}>
            Votre commande de <b>{formatPrice(order.total)}</b> est enregistrée, statut « {order.statusLabel} ».
            Nous vous contactons au {order.phone} par téléphone ou WhatsApp pour confirmer le paiement {order.paymentMethodLabel} et organiser la livraison.
          </p>
          <div style={{ textAlign: 'left', marginBottom: 22 }}>
            <OrderSummary lines={order.items.map((item) => ({ ...item, name: item.productName }))} total={order.total} />
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn-dark">Retour à l'accueil</Link>
            <Link to="/mes-commandes" className="btn btn-outline">Voir mes commandes</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
