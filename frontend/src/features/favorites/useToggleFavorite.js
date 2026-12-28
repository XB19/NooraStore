import { useRequireLogin } from '@/features/auth/useRequireLogin'
import { useFlash } from '@/shared/context/FlashContext'
import { useFavorites } from './FavoritesContext'

export function useToggleFavorite() {
  const { toggleFavorite } = useFavorites()
  const { addFlash } = useFlash()
  const requireLogin = useRequireLogin()

  return (productId) => requireLogin(async () => {
    try {
      await toggleFavorite(productId)
    } catch (error) {
      addFlash(error.message, 'error')
    }
  })
}
