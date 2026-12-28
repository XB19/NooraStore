import { useParams } from 'react-router-dom'
import { useApi } from '@/shared/hooks/useApi'
import { adminApi } from '../../adminApi'
import AdminStatus from '../../components/AdminStatus'
import DeleteConfirmation from '../../components/DeleteConfirmation'

export default function CategoryDeletePage() {
  const { id } = useParams()
  const { data: category, error } = useApi(() => adminApi.categories.get(id), [id])

  if (!category) return <AdminStatus error={error} />

  return (
    <DeleteConfirmation
      kicker="Catégories"
      title="Supprimer une catégorie"
      onConfirm={() => adminApi.categories.delete(id)}
      backTo="/gestion/categories"
      successMessage={`Catégorie « ${category.name} » supprimée.`}
    >
      Êtes-vous sûr de vouloir supprimer <b>« {category.name} »</b> ? Ses éventuelles sous-catégories seront supprimées avec elle.
    </DeleteConfirmation>
  )
}
