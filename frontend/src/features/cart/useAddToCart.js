import { useRequireLogin } from '@/features/auth/useRequireLogin'
import { useFlash } from '@/shared/context/FlashContext'
import { useCart } from './CartContext'

export function useAddToCart() {
  const { addToCart } = useCart()
  const { addFlash } = useFlash()
  const requireLogin = useRequireLogin()

  return (product) => requireLogin(async () => {
    try {
      await addToCart(product.id)
      addFlash(`« ${product.name} » ajouté au panier.`, 'success')
    } catch (error) {
      addFlash(error.message, 'error')
    }
  })
}
