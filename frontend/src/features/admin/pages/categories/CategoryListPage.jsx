import { Link } from 'react-router-dom'
import { useApi } from '@/shared/hooks/useApi'
import { adminApi } from '../../adminApi'
import AdminHeader from '../../components/AdminHeader'
import AdminTable from '../../components/AdminTable'
import Thumbnail from '../../components/Thumbnail'

export default function CategoryListPage() {
  const { data: categories, error } = useApi(adminApi.categories.list)

  return (
    <>
      <AdminHeader kicker="Catalogue" title="Catégories">
        <Link to="/gestion/categories/nouvelle" className="btn btn-dark">+ Nouvelle catégorie</Link>
      </AdminHeader>
      <AdminTable
        columns={['Catégorie', 'Parente', 'Slug', 'Articles', '']}
        rows={categories}
        error={error}
        emptyMessage="Aucune catégorie pour le moment."
        renderRow={(category) => (
          <tr key={category.id}>
            <td style={{ display: 'flex', alignItems: 'center', gap: 12 }}><Thumbnail src={category.imageUrl} /><b>{category.name}</b></td>
            <td>{category.parentName || '—'}</td>
            <td><span className="ap-pill">{category.slug}</span></td>
            <td>{category.productCount}</td>
            <td>
              <div className="ap-actions">
                <Link to={`/gestion/categories/${category.id}/modifier`}>Modifier</Link>
                <Link to={`/gestion/categories/${category.id}/supprimer`} className="danger">Supprimer</Link>
              </div>
            </td>
          </tr>
        )}
      />
    </>
  )
}
