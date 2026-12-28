import { api } from '@/shared/api/client'

export const ordersApi = {
  checkout: (delivery) => api.post('/orders', delivery),
  list: () => api.get('/orders'),
  get: (id) => api.get(`/orders/${id}`),
}
