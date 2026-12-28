import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useAuth } from '@/features/auth/AuthContext'
import { cartApi } from './cartApi'

const EMPTY_CART = { items: [], itemCount: 0, total: 0 }
const CartContext = createContext(null)

export function CartProvider({ children }) {
  const { user } = useAuth()
  const userId = user?.id
  const [cart, setCart] = useState(EMPTY_CART)
  const [status, setStatus] = useState({ loaded: false, error: null })

  const refresh = useCallback(async () => {
    try {
      setCart(await cartApi.get())
      setStatus({ loaded: true, error: null })
    } catch (error) {
      setStatus({ loaded: false, error })
    }
  }, [])

  useEffect(() => {
    setCart(EMPTY_CART)
    setStatus({ loaded: false, error: null })
    if (userId) refresh()
  }, [userId, refresh])

  const value = useMemo(() => ({
    cart,
    ...status,
    refresh,
    addToCart: async (productId) => setCart(await cartApi.add(productId)),
    updateQuantity: async (itemId, quantity) => setCart(await cartApi.updateQuantity(itemId, quantity)),
    removeItem: async (itemId) => setCart(await cartApi.remove(itemId)),
  }), [cart, status, refresh])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  return useContext(CartContext)
}
