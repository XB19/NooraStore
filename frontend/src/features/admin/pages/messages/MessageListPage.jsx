import { Link } from 'react-router-dom'
import { useApi } from '@/shared/hooks/useApi'
import { formatDateTime, pluralize } from '@/shared/utils/format'
import { adminApi } from '../../adminApi'
import AdminHeader from '../../components/AdminHeader'
import AdminTable from '../../components/AdminTable'

export default function MessageListPage() {
  const { data: messages, error } = useApi(adminApi.messages.list)

  return (
    <>
      <AdminHeader kicker="Contact" title="Messages reçus" subtitle={messages && pluralize(messages.length, 'message')} />
      <AdminTable
        columns={['', 'Nom', 'Sujet', 'Email', 'Téléphone', 'Reçu le', '']}
        rows={messages}
        error={error}
        emptyMessage="Aucun message pour le moment."
        renderRow={(message) => (
          <tr key={message.id} style={message.read ? undefined : { fontWeight: 600 }}>
            <td>{!message.read && <span className="ap-pill ap-pill-off">non lu</span>}</td>
            <td><Link to={`/gestion/messages/${message.id}`}>{message.name}</Link></td>
            <td>{message.subject || '—'}</td>
            <td>{message.email || '—'}</td>
            <td>{message.phone || '—'}</td>
            <td>{formatDateTime(message.createdAt)}</td>
            <td>
              <div className="ap-actions">
                <Link to={`/gestion/messages/${message.id}`}>Voir</Link>
                <Link to={`/gestion/messages/${message.id}/supprimer`} className="danger">Supprimer</Link>
              </div>
            </td>
          </tr>
        )}
      />
    </>
  )
}
