import { Link, useParams } from 'react-router-dom'
import { ORDER_STATUSES } from '@/features/orders/orderStatus'
import { SelectField } from '@/shared/components/FormFields'
import { useFlash } from '@/shared/context/FlashContext'
import { useApi } from '@/shared/hooks/useApi'
import { useForm } from '@/shared/hooks/useForm'
import { formatDateTime, formatPrice, whatsappLink } from '@/shared/utils/format'
import { adminApi } from '../../adminApi'
import AdminHeader from '../../components/AdminHeader'
import AdminStatus from '../../components/AdminStatus'
import AdminTable from '../../components/AdminTable'
import ContactButton from '../../components/ContactButton'
import DetailRow from '../../components/DetailRow'

function StatusForm({ order }) {
  const { addFlash } = useFlash()
  const form = useForm({ status: order.status })

  async function submit({ status }) {
    await adminApi.orders.updateStatus(order.id, status)
    addFlash(`Statut de la commande #${order.id} mis à jour.`, 'success')
  }

  return (
    <form onSubmit={form.handleSubmit(submit, (error) => addFlash(error.message, 'error'))}>
      <SelectField label="Statut de la commande" options={ORDER_STATUSES} {...form.field('status')} />
      <button type="submit" className="btn btn-dark" style={{ width: '100%' }} disabled={form.submitting}>Mettre à jour</button>
    </form>
  )
}

export default function OrderDetailPage() {
  const { id } = useParams()
  const { data: order, error } = useApi(() => adminApi.orders.get(id), [id])

  if (!order) return <AdminStatus error={error} />

  return (
    <>
      <AdminHeader kicker="Commandes" title={`Commande #${order.id}`}>
        <Link to="/gestion/commandes" className="btn btn-outline">← Retour à la liste</Link>
      </AdminHeader>
      <div className="ap-detail-grid">
        <div className="ap-panel">
          <h2>Articles commandés</h2>
          <AdminTable
            columns={['Produit', 'Prix unitaire', 'Qté', 'Sous-total']}
            rows={order.items}
            renderRow={(item) => (
              <tr key={item.id}>
                <td>{item.productName}</td>
                <td>{formatPrice(item.unitPrice)}</td>
                <td>{item.quantity}</td>
                <td>{formatPrice(item.subtotal)}</td>
              </tr>
            )}
          />
          <div style={{ textAlign: 'right', fontSize: 16, fontWeight: 700 }}>Total : {formatPrice(order.total)}</div>
        </div>
        <div>
          <div className="ap-panel">
            <h2>Client</h2>
            <DetailRow label="Nom">{order.fullName}</DetailRow>
            <DetailRow label="Téléphone">{order.phone}</DetailRow>
            <DetailRow label="Adresse">{order.address}</DetailRow>
            <DetailRow label="Compte">{order.username}</DetailRow>
            <DetailRow label="Paiement">{order.paymentMethodLabel}</DetailRow>
            <DetailRow label="Passée le">{formatDateTime(order.createdAt)}</DetailRow>
            <div style={{ marginTop: 12, display: 'flex', gap: 10 }}>
              <ContactButton href={`tel:${order.phone}`}>Appeler</ContactButton>
              <ContactButton href={whatsappLink(order.phone)}>WhatsApp</ContactButton>
            </div>
          </div>
          <div className="ap-panel">
            <h2>Statut</h2>
            <StatusForm order={order} />
          </div>
        </div>
      </div>
    </>
  )
}
