import { api } from '@/shared/api/client'

export const authApi = {
  /** `null` si le visiteur n'est pas connecté. */
  me: () => api.get('/auth/me'),
  login: (credentials) => api.post('/auth/login', credentials),
  register: (account) => api.post('/auth/register', account),
  logout: () => api.post('/auth/logout'),
}
