import { api } from '@/shared/api/client'

export const contactApi = {
  send: (message) => api.post('/contact', message),
}
