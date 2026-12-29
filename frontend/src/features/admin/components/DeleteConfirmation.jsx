import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useFlash } from '@/shared/context/FlashContext'
import AdminHeader from './AdminHeader'

export default function DeleteConfirmation({ kicker, title, children, onConfirm, backTo, successMessage }) {
  const navigate = useNavigate()
  const { addFlash } = useFlash()
  const [deleting, setDeleting] = useState(false)

  async function handleDelete() {
    setDeleting(true)
    try {
      await onConfirm()
      addFlash(successMessage, 'success')
    } catch (error) {
      addFlash(error.message, 'error')
    }
    navigate(backTo)
  }

  return (
    <>
      <AdminHeader kicker={kicker} title={title} />
      <div className="ap-panel" style={{ maxWidth: 520 }}>
        <p style={{ marginBottom: 20 }}>{children}</p>
        <div style={{ display: 'flex', gap: 12 }}>
          <button type="button" className="btn btn-dark" style={{ background: 'var(--danger)' }} disabled={deleting} onClick={handleDelete}>Supprimer définitivement</button>
          <Link to={backTo} className="btn btn-outline">Annuler</Link>
        </div>
      </div>
    </>
  )
}
