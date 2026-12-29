import { useSearchParams } from 'react-router-dom'
import { isOnSale } from './discount'

const FILTER_PARAMS = ['prixMin', 'prixMax', 'promo']

export const SORTS = [
  { value: '', label: 'Nouveautés' },
  { value: 'prix-croissant', label: 'Prix croissant', compare: (a, b) => a.price - b.price },
  { value: 'prix-decroissant', label: 'Prix décroissant', compare: (a, b) => b.price - a.price },
]

/** Filtres et tri conservés dans l'adresse : la page reste partageable et le bouton Retour fonctionne. */
export function useProductFilters(products) {
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = {
    minPrice: searchParams.get('prixMin') ?? '',
    maxPrice: searchParams.get('prixMax') ?? '',
    onSale: searchParams.has('promo'),
    sort: searchParams.get('tri') ?? '',
  }

  /** Une valeur vide retire le paramètre. */
  function setParams(changes) {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous)
      Object.entries(changes).forEach(([name, value]) => (value ? next.set(name, value) : next.delete(name)))
      return next
    })
  }

  const visible = products.filter((product) => (
    (!filters.minPrice || product.price >= Number(filters.minPrice))
    && (!filters.maxPrice || product.price <= Number(filters.maxPrice))
    && (!filters.onSale || isOnSale(product))
  ))
  const compare = SORTS.find((sort) => sort.value === filters.sort)?.compare
  if (compare) visible.sort(compare)

  return {
    filters,
    visible,
    hasFilters: FILTER_PARAMS.some((name) => searchParams.has(name)),
    setPriceRange: (min, max) => setParams({ prixMin: min, prixMax: max }),
    setOnSale: (onSale) => setParams({ promo: onSale ? '1' : '' }),
    setSort: (sort) => setParams({ tri: sort }),
    clear: () => setParams(Object.fromEntries(FILTER_PARAMS.map((name) => [name, '']))),
  }
}
