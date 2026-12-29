import ProductGrid from '@/features/catalog/components/ProductGrid'
import PageHeader from '@/shared/components/PageHeader'
import PageStatus from '@/shared/components/PageStatus'
import { useFavorites } from '../FavoritesContext'

export default function FavoritesPage() {
  const { products, loaded, error } = useFavorites()

  if (!loaded) return <PageStatus error={error} />
  return (
    <>
      <PageHeader title="Mes favoris" breadcrumb={[{ label: 'Mes favoris' }]} count={products.length} />
      <div className="wrap"><ProductGrid products={products} emptyMessage="Touchez le cœur d'un article pour le retrouver ici." /></div>
    </>
  )
}
