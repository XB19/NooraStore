import { Link, useParams } from 'react-router-dom'
import { useFlash } from '@/shared/context/FlashContext'
import { useApi } from '@/shared/hooks/useApi'
import { formatDateTime, whatsappLink } from '@/shared/utils/format'
import { adminApi } from '../../adminApi'
import AdminHeader from '../../components/AdminHeader'
import AdminStatus from '../../components/AdminStatus'
import ContactButton from '../../components/ContactButton'
import DetailRow from '../../components/DetailRow'
import { useUnreadMessages } from '../../UnreadMessagesContext'

export default function MessageDetailPage() {
  const { id } = useParams()
  const { refreshUnread } = useUnreadMessages()
  const { addFlash } = useFlash()

  // Ouvrir un message le marque comme lu.
  const { data: message, error, setData } = useApi(async () => {
    const opened = await adminApi.messages.updateRead(id, true)
    refreshUnread()
    return opened
  }, [id])

  async function toggleRead() {
    try {
      setData(await adminApi.messages.updateRead(id, !message.read))
      refreshUnread()
      addFlash('Message mis à jour.', 'success')
    } catch (e) {
      addFlash(e.message, 'error')
    }
  }

  if (!message) return <AdminStatus error={error} />

  return (
    <>
      <AdminHeader kicker="Messages" title={message.subject || 'Sans sujet'}>
        <Link to="/gestion/messages" className="btn btn-outline">← Retour à la liste</Link>
      </AdminHeader>
      <div className="ap-detail-grid">
        <div className="ap-panel">
          <h2>Message</h2>
          <p style={{ whiteSpace: 'pre-line', lineHeight: 1.7 }}>{message.message}</p>
        </div>
        <div>
          <div className="ap-panel">
            <h2>Expéditeur</h2>
            <DetailRow label="Nom">{message.name}</DetailRow>
            <DetailRow label="Email">{message.email}</DetailRow>
            <DetailRow label="Téléphone">{message.phone}</DetailRow>
            <DetailRow label="Reçu le">{formatDateTime(message.createdAt)}</DetailRow>
            <div style={{ marginTop: 12, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {message.email && <ContactButton href={`mailto:${message.email}`}>Répondre par email</ContactButton>}
              {message.phone && <ContactButton href={whatsappLink(message.phone)}>WhatsApp</ContactButton>}
            </div>
          </div>
          <div className="ap-panel">
            <button type="button" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', marginBottom: 10 }} onClick={toggleRead}>
              {message.read ? 'Marquer comme non lu' : 'Marquer comme lu'}
            </button>
            <Link to={`/gestion/messages/${id}/supprimer`} className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', color: 'var(--danger)', borderColor: 'var(--danger)' }}>
              Supprimer le message
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
