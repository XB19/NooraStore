import { useParams } from 'react-router-dom'
import { useApi } from '@/shared/hooks/useApi'
import { adminApi } from '../../adminApi'
import AdminStatus from '../../components/AdminStatus'
import DeleteConfirmation from '../../components/DeleteConfirmation'
import { useUnreadMessages } from '../../UnreadMessagesContext'

export default function MessageDeletePage() {
  const { id } = useParams()
  const { refreshUnread } = useUnreadMessages()
  const { data: message, error } = useApi(() => adminApi.messages.get(id), [id])

  if (!message) return <AdminStatus error={error} />

  async function handleConfirm() {
    await adminApi.messages.delete(id)
    refreshUnread()
  }

  return (
    <DeleteConfirmation
      kicker="Messages"
      title="Supprimer un message"
      onConfirm={handleConfirm}
      backTo="/gestion/messages"
      successMessage={`Message de « ${message.name} » supprimé.`}
    >
      Êtes-vous sûr de vouloir supprimer le message de <b>« {message.name} »</b> ({message.subject || 'sans sujet'}) ? Cette action est définitive.
    </DeleteConfirmation>
  )
}
