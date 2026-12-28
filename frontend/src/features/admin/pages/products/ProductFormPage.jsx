import { Link, useParams } from 'react-router-dom'
import { useApi } from '@/shared/hooks/useApi'
import { adminApi } from '../../adminApi'
import AdminHeader from '../../components/AdminHeader'
import AdminStatus from '../../components/AdminStatus'
import ProductForm from './ProductForm'
import ProductPhotos from './ProductPhotos'

export default function ProductFormPage() {
  const { id } = useParams()
  const { data, error } = useApi(
    () => Promise.all([adminApi.categories.list(), id ? adminApi.products.get(id) : null]),
    [id],
  )

  if (!data) return <AdminStatus error={error} />

  const [categories, product] = data
  return (
    <>
      <AdminHeader kicker="Produits" title={product ? product.name : 'Nouveau produit'}>
        <Link to="/gestion/produits" className="btn btn-outline">← Retour à la liste</Link>
      </AdminHeader>
      <ProductForm product={product} categories={categories} />
      {product
        ? <ProductPhotos product={product} />
        : <p style={{ fontSize: 12, color: 'var(--ink-soft)' }}>Vous pourrez ajouter des photos une fois le produit créé.</p>}
    </>
  )
}
