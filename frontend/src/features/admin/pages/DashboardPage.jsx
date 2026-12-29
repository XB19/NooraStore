import { Link, useNavigate } from 'react-router-dom'
import { orderStatusClass } from '@/features/orders/orderStatus'
import Icon from '@/shared/components/Icon'
import { useApi } from '@/shared/hooks/useApi'
import { formatDate, formatPrice, pluralize } from '@/shared/utils/format'
import { adminApi } from '../adminApi'
import AdminHeader from '../components/AdminHeader'
import AdminStatus from '../components/AdminStatus'
import AdminTable from '../components/AdminTable'

function Stat({ to, value, label }) {
  return (
    <Link to={to} className="ap-stat">
      <div className="num">{value}</div>
      <div className="lab">{label}</div>
      <Icon name="arrowRight" size={18} />
    </Link>
  )
}

function PanelHeader({ title, to, children }) {
  return (
    <div className="ap-panel-head">
      <h2>{title} {children}</h2>
      <Link to={to}>Tout voir</Link>
    </div>
  )
}

function MessagePreview({ message }) {
  return (
    <Link to={`/gestion/messages/${message.id}`} className="ap-message">
      <b style={{ fontSize: 13 }}>{message.name}</b>
      {!message.read && <span className="ap-pill ap-pill-off" style={{ marginLeft: 4 }}>non lu</span>}
      <div style={{ fontSize: 12, color: 'var(--ink-soft)' }}>{message.subject || 'Sans sujet'} · {formatDate(message.createdAt)}</div>
    </Link>
  )
}

export default function DashboardPage() {
  const { data, error } = useApi(adminApi.dashboard)
  const navigate = useNavigate()

  /** Toute la ligne est cliquable ; le lien du numéro reste utilisable seul (clavier, nouvel onglet). */
  function openOrder(e, id) {
    if (!e.target.closest('a')) navigate(`/gestion/commandes/${id}`)
  }

  if (!data) return <AdminStatus error={error} />

  return (
    <>
      <AdminHeader kicker="Aperçu" title="Tableau de bord" />
      <div className="ap-stats">
        <Stat to="/gestion/commandes" value={data.totalOrders} label="Commandes au total" />
        <Stat to="/gestion/commandes?statut=EN_ATTENTE" value={data.pendingOrders} label="En attente de paiement" />
        <Stat to="/gestion/commandes" value={formatPrice(data.revenue)} label="Montant des commandes (hors annulées)" />
        <Stat to="/gestion/produits" value={data.activeProducts} label="Produits actifs" />
      </div>
      <div className="ap-detail-grid">
        <div className="ap-panel">
          <PanelHeader title="Dernières commandes" to="/gestion/commandes" />
          <AdminTable
            columns={['Commande', 'Client', 'Statut', 'Total']}
            rows={data.recentOrders}
            emptyMessage="Aucune commande pour le moment."
            renderRow={(order) => (
              <tr key={order.id} className="ap-row-link" onClick={(e) => openOrder(e, order.id)}>
                <td><Link to={`/gestion/commandes/${order.id}`}>#{order.id}</Link></td>
                <td>{order.fullName}</td>
                <td><span className={orderStatusClass(order.status)}>{order.statusLabel}</span></td>
                <td>{formatPrice(order.total)}</td>
              </tr>
            )}
          />
        </div>
        <div className="ap-panel">
          <PanelHeader title="Messages reçus" to="/gestion/messages">
            {data.unreadMessages > 0 && <span className="ap-pill ap-pill-off">{pluralize(data.unreadMessages, 'non lu')}</span>}
          </PanelHeader>
          {data.recentMessages.length > 0
            ? data.recentMessages.map((message) => <MessagePreview key={message.id} message={message} />)
            : <p className="ap-empty">Aucun message pour le moment.</p>}
        </div>
      </div>
    </>
  )
}
