import { Link } from 'react-router-dom'
import { orderStatusClass } from '@/features/orders/orderStatus'
import { useApi } from '@/shared/hooks/useApi'
import { formatDate, formatPrice, pluralize } from '@/shared/utils/format'
import { adminApi } from '../adminApi'
import AdminHeader from '../components/AdminHeader'
import AdminStatus from '../components/AdminStatus'
import AdminTable from '../components/AdminTable'

function Stat({ value, label }) {
  return <div className="ap-stat"><div className="num">{value}</div><div className="lab">{label}</div></div>
}

function MessagePreview({ message }) {
  return (
    <Link to={`/gestion/messages/${message.id}`} style={{ display: 'block', padding: '10px 0', borderBottom: '1px dashed var(--line)' }}>
      <b style={{ fontSize: 13 }}>{message.name}</b>
      {!message.read && <span className="ap-pill ap-pill-off" style={{ marginLeft: 4 }}>non lu</span>}
      <div style={{ fontSize: 12, color: 'var(--ink-soft)' }}>{message.subject || 'Sans sujet'} · {formatDate(message.createdAt)}</div>
    </Link>
  )
}

export default function DashboardPage() {
  const { data, error } = useApi(adminApi.dashboard)

  if (!data) return <AdminStatus error={error} />

  return (
    <>
      <AdminHeader kicker="Aperçu" title="Tableau de bord" />
      <div className="ap-stats">
        <Stat value={data.totalOrders} label="Commandes au total" />
        <Stat value={data.pendingOrders} label="En attente de paiement" />
        <Stat value={formatPrice(data.revenue)} label="Montant des commandes (hors annulées)" />
        <Stat value={data.activeProducts} label="Produits actifs" />
      </div>
      <div className="ap-detail-grid">
        <div className="ap-panel">
          <h2>Dernières commandes</h2>
          <AdminTable
            columns={['Commande', 'Client', 'Statut', 'Total']}
            rows={data.recentOrders}
            emptyMessage="Aucune commande pour le moment."
            renderRow={(order) => (
              <tr key={order.id}>
                <td><Link to={`/gestion/commandes/${order.id}`}>#{order.id}</Link></td>
                <td>{order.fullName}</td>
                <td><span className={orderStatusClass(order.status)}>{order.statusLabel}</span></td>
                <td>{formatPrice(order.total)}</td>
              </tr>
            )}
          />
        </div>
        <div className="ap-panel">
          <h2>Messages reçus {data.unreadMessages > 0 && <span className="ap-pill ap-pill-off">{pluralize(data.unreadMessages, 'non lu')}</span>}</h2>
          {data.recentMessages.length > 0
            ? data.recentMessages.map((message) => <MessagePreview key={message.id} message={message} />)
            : <p className="ap-empty">Aucun message pour le moment.</p>}
        </div>
      </div>
    </>
  )
}
