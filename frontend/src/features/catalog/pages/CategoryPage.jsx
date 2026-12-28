import { useParams } from 'react-router-dom'
import PageStatus from '@/shared/components/PageStatus'
import { useApi } from '@/shared/hooks/useApi'
import { catalogApi } from '../catalogApi'
import { categoryBreadcrumb } from '../categoryBreadcrumb'
import ProductListing from '../components/ProductListing'

export default function CategoryPage() {
  const { slug } = useParams()
  const { data: category, error } = useApi(() => catalogApi.category(slug), [slug])

  if (!category) return <PageStatus error={error} />

  const breadcrumb = [...categoryBreadcrumb(category.breadcrumb.slice(0, -1)), { label: category.name }]
  return <ProductListing title={category.name} breadcrumb={breadcrumb} products={category.products} />
}
