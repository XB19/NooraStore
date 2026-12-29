import PageHeader from '@/shared/components/PageHeader'
import { SORTS, useProductFilters } from '../useProductFilters'
import ProductFilters from './ProductFilters'
import ProductGrid from './ProductGrid'

export default function ProductListing({ title, breadcrumb, products }) {
  const { filters, visible, hasFilters, setPriceRange, setOnSale, setSort, clear } = useProductFilters(products)

  return (
    <>
      <PageHeader title={title} breadcrumb={breadcrumb} count={visible.length} />
      <div className="wrap listing">
        <ProductFilters filters={filters} setPriceRange={setPriceRange} setOnSale={setOnSale} />
        <div>
          <div className="listing-bar">
            {hasFilters && <button type="button" onClick={clear}>Effacer les filtres</button>}
            <label>
              Trier par
              <select value={filters.sort} onChange={(e) => setSort(e.target.value)}>
                {SORTS.map((sort) => <option key={sort.value} value={sort.value}>{sort.label}</option>)}
              </select>
            </label>
          </div>
          <ProductGrid products={visible} emptyMessage={hasFilters ? 'Aucun article ne correspond à ces filtres.' : undefined} />
        </div>
      </div>
    </>
  )
}
