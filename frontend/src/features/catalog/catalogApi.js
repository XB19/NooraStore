import { api } from '@/shared/api/client'
import { IS_SHOWCASE } from '@/showcase/isShowcase'
import { showcaseCatalogApi } from '@/showcase/showcaseCatalogApi'

const serverCatalogApi = {
  home: () => api.get('/home'),
  categories: () => api.get('/categories'),
  category: (slug) => api.get(`/categories/${encodeURIComponent(slug)}`),
  search: (query) => api.get(`/products?q=${encodeURIComponent(query)}`),
  product: (slug) => api.get(`/products/${encodeURIComponent(slug)}`),
}

export const catalogApi = IS_SHOWCASE ? showcaseCatalogApi : serverCatalogApi
