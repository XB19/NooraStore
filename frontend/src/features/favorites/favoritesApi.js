import { api } from '@/shared/api/client'

export const favoritesApi = {
  list: () => api.get('/favorites'),
  add: (productId) => api.put(`/favorites/${productId}`),
  remove: (productId) => api.delete(`/favorites/${productId}`),
}
