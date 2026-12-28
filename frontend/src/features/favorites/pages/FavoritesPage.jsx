import ProductListing from '@/features/catalog/components/ProductListing'
import PageStatus from '@/shared/components/PageStatus'
import { useFavorites } from '../FavoritesContext'

export default function FavoritesPage() {
  const { products, loaded, error } = useFavorites()

  if (!loaded) return <PageStatus error={error} />
  return <ProductListing title="Mes favoris" breadcrumb={[{ label: 'Mes favoris' }]} products={products} />
}
