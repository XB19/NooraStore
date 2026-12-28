import { Link, useSearchParams } from 'react-router-dom'
import { ORDER_STATUSES, orderStatusClass } from '@/features/orders/orderStatus'
import { useFlash } from '@/shared/context/FlashContext'
import { useApi } from '@/shared/hooks/useApi'
import { formatDateTime, formatPrice, pluralize, whatsappLink } from '@/shared/utils/format'
import { adminApi } from '../../adminApi'
import AdminHeader from '../../components/AdminHeader'
import AdminTable from '../../components/AdminTable'

const FILTERS = [{ value: '', label: 'Toutes' }, ...ORDER_STATUSES]

export default function OrderListPage() {
  const [searchParams] = useSearchParams()
  const currentStatus = searchParams.get('statut') ?? ''
  const { addFlash } = useFlash()
  const { data: orders, error, setData } = useApi(() => adminApi.orders.list(currentStatus), [currentStatus])

  async function changeStatus(id, status) {
    try {
      const updated = await adminApi.orders.updateStatus(id, status)
      setData((list) => list.map((order) => (order.id === id ? updated : order)))
      addFlash(`Commande #${id} : ${updated.statusLabel}.`, 'success')
    } catch (e) {
      addFlash(e.message, 'error')
    }
  }

  return (
    <>
      <AdminHeader kicker="Ventes" title="Commandes" subtitle={orders && pluralize(orders.length, 'commande')} />
      <div className="ap-toolbar">
        <div className="ap-filters">
          {FILTERS.map(({ value, label }) => (
            <Link key={value} to={value ? `?statut=${value}` : '.'} className={value === currentStatus ? 'is-active' : undefined}>{label}</Link>
          ))}
        </div>
      </div>
      <AdminTable
        columns={['Commande', 'Client', 'Téléphone', 'Paiement', 'Statut', 'Total', 'Date', '']}
        rows={orders}
        error={error}
        emptyMessage="Aucune commande pour le moment."
        renderRow={(order) => (
          <tr key={order.id}>
            <td><Link to={`/gestion/commandes/${order.id}`} style={{ fontWeight: 600 }}>#{order.id}</Link></td>
            <td>{order.fullName}</td>
            <td>{order.phone}</td>
            <td>{order.paymentMethodLabel}</td>
            <td>
              <select className={orderStatusClass(order.status)} value={order.status} aria-label={`Statut de la commande ${order.id}`} onChange={(e) => changeStatus(order.id, e.target.value)}>
                {ORDER_STATUSES.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
              </select>
            </td>
            <td>{formatPrice(order.total)}</td>
            <td>{formatDateTime(order.createdAt)}</td>
            <td>
              <div className="ap-actions">
                <Link to={`/gestion/commandes/${order.id}`}>Voir</Link>
                <a href={whatsappLink(order.phone)} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </div>
            </td>
          </tr>
        )}
      />
    </>
  )
}
