import { api } from '@/shared/api/client'

function imageForm(file, fields = {}) {
  const data = new FormData()
  data.append('image', file)
  Object.entries(fields).forEach(([name, value]) => data.append(name, value))
  return data
}

export const adminApi = {
  dashboard: () => api.get('/admin/dashboard'),

  products: {
    list: ({ category = '', query = '' } = {}) => api.get(`/admin/products?${new URLSearchParams({ category, q: query })}`),
    get: (id) => api.get(`/admin/products/${id}`),
    create: (product) => api.post('/admin/products', product),
    update: (id, product) => api.put(`/admin/products/${id}`, product),
    delete: (id) => api.delete(`/admin/products/${id}`),
    addImage: (id, file, fields) => api.post(`/admin/products/${id}/images`, imageForm(file, fields)),
    deleteImage: (id, imageId) => api.delete(`/admin/products/${id}/images/${imageId}`),
  },

  categories: {
    list: () => api.get('/admin/categories'),
    get: (id) => api.get(`/admin/categories/${id}`),
    create: (category) => api.post('/admin/categories', category),
    update: (id, category) => api.put(`/admin/categories/${id}`, category),
    updateImage: (id, file) => api.put(`/admin/categories/${id}/image`, imageForm(file)),
    delete: (id) => api.delete(`/admin/categories/${id}`),
  },

  orders: {
    list: (status) => api.get(`/admin/orders${status ? `?status=${encodeURIComponent(status)}` : ''}`),
    get: (id) => api.get(`/admin/orders/${id}`),
    updateStatus: (id, status) => api.patch(`/admin/orders/${id}`, { status }),
  },

  messages: {
    list: () => api.get('/admin/messages'),
    unreadCount: () => api.get('/admin/messages/unread-count'),
    get: (id) => api.get(`/admin/messages/${id}`),
    updateRead: (id, read) => api.patch(`/admin/messages/${id}`, { read }),
    delete: (id) => api.delete(`/admin/messages/${id}`),
  },
}
