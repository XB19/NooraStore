import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'

const DISPLAY_MS = 6000
const FlashContext = createContext(null)

/** Messages temporaires affichés en haut de page. */
export function FlashProvider({ children }) {
  const [flashes, setFlashes] = useState([])
  const nextId = useRef(1)

  const dismissFlash = useCallback((id) => {
    setFlashes((list) => list.filter((flash) => flash.id !== id))
  }, [])

  const addFlash = useCallback((message, type = 'info') => {
    const id = nextId.current++
    setFlashes((list) => [...list, { id, message, type }])
    setTimeout(() => dismissFlash(id), DISPLAY_MS)
  }, [dismissFlash])

  const value = useMemo(() => ({ flashes, addFlash, dismissFlash }), [flashes, addFlash, dismissFlash])
  return <FlashContext.Provider value={value}>{children}</FlashContext.Provider>
}

export function useFlash() {
  return useContext(FlashContext)
}
