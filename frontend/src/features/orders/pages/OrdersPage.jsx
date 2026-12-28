import { Link } from 'react-router-dom'
import PageHeader from '@/shared/components/PageHeader'
import PageStatus from '@/shared/components/PageStatus'
import { useApi } from '@/shared/hooks/useApi'
import { formatDateTime, formatPrice } from '@/shared/utils/format'
import { ordersApi } from '../ordersApi'
import { orderStatusClass } from '../orderStatus'

function OrderCard({ order }) {
  return (
    <div className="order-card">
      <div className="order-card-head">
        <div><b>Commande #{order.id}</b><span className="order-date">{formatDateTime(order.createdAt)}</span></div>
        <span className={orderStatusClass(order.status)}>{order.statusLabel}</span>
      </div>
      <div className="order-card-body">
        {order.items.map((item) => <span className="order-item-line" key={item.id}>{item.quantity} × {item.productName}</span>)}
      </div>
      <div className="order-card-foot">
        <span>{order.paymentMethodLabel}</span>
        <span className="cart-total">{formatPrice(order.total)}</span>
      </div>
    </div>
  )
}

export default function OrdersPage() {
  const { data: orders, error } = useApi(ordersApi.list)

  if (!orders) return <PageStatus error={error} />

  return (
    <>
      <PageHeader title="Mes commandes" breadcrumb={[{ label: 'Mes commandes' }]} />
      <section className="orderspage">
        <div className="wrap">
          {orders.length > 0 ? (
            <div className="order-list">{orders.map((order) => <OrderCard key={order.id} order={order} />)}</div>
          ) : (
            <>
              <p style={{ color: 'var(--ink-soft)', marginBottom: 20 }}>Vous n'avez pas encore passé de commande.</p>
              <Link to="/catalogue" className="btn btn-dark">Voir le catalogue</Link>
            </>
          )}
        </div>
      </section>
    </>
  )
}
