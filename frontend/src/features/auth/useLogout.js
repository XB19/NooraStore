import { useNavigate } from 'react-router-dom'
import { useFlash } from '@/shared/context/FlashContext'
import { useAuth } from './AuthContext'

export function useLogout() {
  const { logout } = useAuth()
  const { addFlash } = useFlash()
  const navigate = useNavigate()

  return async () => {
    try {
      // Quitter d'abord la page, qui peut être réservée aux utilisateurs connectés.
      navigate('/')
      await logout()
    } catch (error) {
      addFlash(error.message, 'error')
    }
  }
}
