import { useSearchParams } from 'react-router-dom'
import PageStatus from '@/shared/components/PageStatus'
import { useApi } from '@/shared/hooks/useApi'
import { catalogApi } from '../catalogApi'
import ProductListing from '../components/ProductListing'

export default function CataloguePage() {
  const [searchParams] = useSearchParams()
  const query = (searchParams.get('q') ?? '').trim()
  const { data: products, error } = useApi(() => catalogApi.search(query), [query])

  if (!products) return <PageStatus error={error} />

  let title = 'Tout le catalogue'
  if (query) title = `Résultats pour « ${query} »`
  else if (searchParams.has('promo')) title = 'Promotions'

  return <ProductListing title={title} breadcrumb={[{ label: title }]} products={products} />
}
