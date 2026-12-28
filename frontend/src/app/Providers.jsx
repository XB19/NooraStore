import { AuthProvider } from '@/features/auth/AuthContext'
import { CartProvider } from '@/features/cart/CartContext'
import { FavoritesProvider } from '@/features/favorites/FavoritesContext'
import { FlashProvider } from '@/shared/context/FlashContext'

export default function Providers({ children }) {
  return (
    <FlashProvider>
      <AuthProvider>
        <CartProvider>
          <FavoritesProvider>{children}</FavoritesProvider>
        </CartProvider>
      </AuthProvider>
    </FlashProvider>
  )
}
