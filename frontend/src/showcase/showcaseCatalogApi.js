import { ApiError } from '@/shared/api/client'
import catalogue from './catalogue.json'

const RELATED_LIMIT = 4
const { categories, products, featuredSlugs } = catalogue

const toCard = ({ images, ...product }) => ({ ...product, imageUrl: images[0]?.url ?? null })

const notFound = () => new ApiError(404, { message: "Cette page n'existe pas ou plus." })

/** Chemin de la racine jusqu'à la catégorie, ou null si elle n'existe pas. */
function findPath(slug, tree = categories) {
  for (const category of tree) {
    if (category.slug === slug) return [category]
    const path = findPath(slug, category.children)
    if (path) return [category, ...path]
  }
  return null
}

const toBreadcrumb = (path) => path.map(({ name, slug }) => ({ label: name, slug }))
const slugsUnder = (category) => [category.slug, ...category.children.flatMap(slugsUnder)]

/** Mêmes méthodes et mêmes réponses que l'API du serveur. */
export const showcaseCatalogApi = {
  home: async () => ({
    categories,
    featuredProducts: products.filter((product) => featuredSlugs.includes(product.slug)).map(toCard),
  }),
  categories: async () => categories,
  category: async (slug) => {
    const path = findPath(slug)
    if (!path) throw notFound()
    const category = path.at(-1)
    const slugs = slugsUnder(category)
    return {
      name: category.name,
      breadcrumb: toBreadcrumb(path),
      products: products.filter((product) => slugs.includes(product.categorySlug)).map(toCard),
    }
  },
  search: async (query) => {
    const text = query.toLowerCase()
    return products
      .filter(({ name, description }) => `${name}\n${description ?? ''}`.toLowerCase().includes(text))
      .map(toCard)
  },
  product: async (slug) => {
    const product = products.find((candidate) => candidate.slug === slug)
    if (!product) throw notFound()
    return {
      product,
      breadcrumb: toBreadcrumb(findPath(product.categorySlug)),
      related: products
        .filter((other) => other.categorySlug === product.categorySlug && other.slug !== slug)
        .slice(0, RELATED_LIMIT)
        .map(toCard),
    }
  },
}
