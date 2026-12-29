import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useApi } from '@/shared/hooks/useApi'
import { catalogApi } from '../catalogApi'

const MOBILE = '(max-width: 760px)'

function CategoryLinks({ categories }) {
  const { pathname } = useLocation()
  return (
    <ul>
      {categories.map((category) => (
        <li key={category.id}>
          <Link to={`/${category.slug}`} className={pathname === `/${category.slug}` ? 'is-active' : undefined}>
            {category.name}<span>{category.productCount}</span>
          </Link>
          {category.children.length > 0 && <CategoryLinks categories={category.children} />}
        </li>
      ))}
    </ul>
  )
}

export default function ProductFilters({ filters, setPriceRange, setOnSale }) {
  const { data: categories } = useApi(catalogApi.categories)
  // Ouverts d'office sur grand écran, repliés sur téléphone.
  const [open, setOpen] = useState(() => !window.matchMedia(MOBILE).matches)

  function handlePriceSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    setPriceRange(data.get('min'), data.get('max'))
  }

  return (
    <details className="filters" open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>Catégories et filtres</summary>
      <section className="filter-categories">
        <h2>Catégories</h2>
        {categories && <CategoryLinks categories={categories} />}
      </section>
      <section>
        <h2>Prix (F CFA)</h2>
        <form className="filter-price" key={`${filters.minPrice}-${filters.maxPrice}`} onSubmit={handlePriceSubmit}>
          <input name="min" type="number" min="0" placeholder="Min" aria-label="Prix minimum" defaultValue={filters.minPrice} />
          <input name="max" type="number" min="0" placeholder="Max" aria-label="Prix maximum" defaultValue={filters.maxPrice} />
          <button type="submit">OK</button>
        </form>
      </section>
      <section>
        <h2>Offres</h2>
        <label className="filter-check">
          <input type="checkbox" checked={filters.onSale} onChange={(e) => setOnSale(e.target.checked)} />
          En promotion
        </label>
      </section>
    </details>
  )
}
