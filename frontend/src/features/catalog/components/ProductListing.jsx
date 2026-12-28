import PageHeader from '@/shared/components/PageHeader'
import { pluralize } from '@/shared/utils/format'
import ProductGrid from './ProductGrid'

export default function ProductListing({ title, breadcrumb, products }) {
  return (
    <>
      <PageHeader title={title} breadcrumb={breadcrumb} count={pluralize(products.length, 'article')} />
      <section className="products">
        <div className="wrap"><ProductGrid products={products} /></div>
      </section>
    </>
  )
}
