import { api } from '@/shared/api/client'

export const catalogApi = {
  home: () => api.get('/home'),
  category: (slug) => api.get(`/categories/${encodeURIComponent(slug)}`),
  search: (query) => api.get(`/products?q=${encodeURIComponent(query)}`),
  product: (slug) => api.get(`/products/${encodeURIComponent(slug)}`),
}
