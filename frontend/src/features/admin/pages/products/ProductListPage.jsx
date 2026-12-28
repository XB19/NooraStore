import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Icon from '@/shared/components/Icon'
import { useApi } from '@/shared/hooks/useApi'
import { formatPrice, pluralize } from '@/shared/utils/format'
import { adminApi } from '../../adminApi'
import AdminHeader from '../../components/AdminHeader'
import AdminTable from '../../components/AdminTable'
import Thumbnail from '../../components/Thumbnail'

function filterParams(category, query) {
  return { ...(category && { categorie: category }), ...(query && { q: query }) }
}

export default function ProductListPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get('categorie') ?? ''
  const query = searchParams.get('q') ?? ''
  const [search, setSearch] = useState(query)

  const { data: categories } = useApi(adminApi.categories.list)
  const { data: products, error } = useApi(() => adminApi.products.list({ category, query }), [category, query])

  function handleSearch(e) {
    e.preventDefault()
    setSearchParams(filterParams(category, search.trim()))
  }

  const filters = [{ slug: '', name: 'Toutes' }, ...(categories ?? [])]

  return (
    <>
      <AdminHeader kicker="Catalogue" title="Produits" subtitle={products && pluralize(products.length, 'article')}>
        <Link to="/gestion/produits/nouveau" className="btn btn-dark">+ Nouveau produit</Link>
      </AdminHeader>
      <div className="ap-toolbar">
        <div className="ap-filters">
          {filters.map(({ slug, name }) => (
            <Link key={slug} to={`?${new URLSearchParams(filterParams(slug, query))}`} className={slug === category ? 'is-active' : undefined}>{name}</Link>
          ))}
        </div>
        <form onSubmit={handleSearch} className="searchbar" role="search" style={{ maxWidth: 280 }}>
          <Icon name="search" />
          <input type="text" value={search} aria-label="Rechercher un produit" placeholder="Rechercher un produit…" onChange={(e) => setSearch(e.target.value)} />
        </form>
      </div>
      <AdminTable
        columns={['Produit', 'Catégorie', 'Prix', 'Statut', 'Mis en avant', '']}
        rows={products}
        error={error}
        emptyMessage="Aucun produit ne correspond à cette recherche."
        renderRow={(product) => (
          <tr key={product.id}>
            <td style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Thumbnail src={product.imageUrl} />
              <Link to={`/gestion/produits/${product.id}/modifier`} style={{ fontWeight: 600 }}>{product.name}</Link>
            </td>
            <td>{product.categoryName}</td>
            <td>
              {formatPrice(product.price)}
              {product.pricePerMeter && <span style={{ color: 'var(--ink-soft)', fontSize: 11.5 }}> ({formatPrice(product.pricePerMeter)}/m)</span>}
            </td>
            <td><span className={`ap-pill ${product.active ? 'ap-pill-on' : 'ap-pill-off'}`}>{product.active ? 'Actif' : 'Inactif'}</span></td>
            <td>{product.featured && <span className="ap-pill ap-pill-featured">Accueil</span>}</td>
            <td>
              <div className="ap-actions">
                <Link to={`/gestion/produits/${product.id}/modifier`}>Modifier</Link>
                <Link to={`/gestion/produits/${product.id}/supprimer`} className="danger">Supprimer</Link>
              </div>
            </td>
          </tr>
        )}
      />
    </>
  )
}
