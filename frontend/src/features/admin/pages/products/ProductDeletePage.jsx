import { useParams } from 'react-router-dom'
import { useApi } from '@/shared/hooks/useApi'
import { adminApi } from '../../adminApi'
import AdminStatus from '../../components/AdminStatus'
import DeleteConfirmation from '../../components/DeleteConfirmation'

export default function ProductDeletePage() {
  const { id } = useParams()
  const { data: product, error } = useApi(() => adminApi.products.get(id), [id])

  if (!product) return <AdminStatus error={error} />

  return (
    <DeleteConfirmation
      kicker="Produits"
      title="Supprimer un produit"
      onConfirm={() => adminApi.products.delete(id)}
      backTo="/gestion/produits"
      successMessage={`Produit « ${product.name} » supprimé.`}
    >
      Êtes-vous sûr de vouloir supprimer <b>« {product.name} »</b> ? Cette action est définitive et retirera aussi ses photos et son historique de favoris.
    </DeleteConfirmation>
  )
}
