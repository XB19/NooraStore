import { api } from '@/shared/api/client'

/** Chaque appel renvoie le panier à jour. */
export const cartApi = {
  get: () => api.get('/cart'),
  add: (productId) => api.post('/cart/items', { productId }),
  updateQuantity: (itemId, quantity) => api.patch(`/cart/items/${itemId}`, { quantity }),
  remove: (itemId) => api.delete(`/cart/items/${itemId}`),
}
