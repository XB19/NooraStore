import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useAuth } from '@/features/auth/AuthContext'
import { favoritesApi } from './favoritesApi'

const NO_FAVORITES = { products: [], loaded: false, error: null }
const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  const { user } = useAuth()
  const userId = user?.id
  const [state, setState] = useState(NO_FAVORITES)

  const refresh = useCallback(async () => {
    try {
      setState({ products: await favoritesApi.list(), loaded: true, error: null })
    } catch (error) {
      setState({ ...NO_FAVORITES, error })
    }
  }, [])

  useEffect(() => {
    setState(NO_FAVORITES)
    if (userId) refresh()
  }, [userId, refresh])

  const value = useMemo(() => {
    const ids = new Set(state.products.map((product) => product.id))
    return {
      ...state,
      count: ids.size,
      isFavorite: (productId) => ids.has(productId),
      toggleFavorite: async (productId) => {
        await (ids.has(productId) ? favoritesApi.remove(productId) : favoritesApi.add(productId))
        await refresh()
      },
    }
  }, [state, refresh])

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export function useFavorites() {
  return useContext(FavoritesContext)
}
