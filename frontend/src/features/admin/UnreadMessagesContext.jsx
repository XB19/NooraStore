import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { adminApi } from './adminApi'

const UnreadMessagesContext = createContext(null)

/** Nombre de messages non lus, affiché dans le menu de l'espace gestion. */
export function UnreadMessagesProvider({ children }) {
  const [unreadCount, setUnreadCount] = useState(0)

  const refreshUnread = useCallback(async () => {
    try {
      const { count } = await adminApi.messages.unreadCount()
      setUnreadCount(count)
    } catch {
      // Simple indicateur : on garde la dernière valeur connue.
    }
  }, [])

  useEffect(() => {
    refreshUnread()
  }, [refreshUnread])

  const value = useMemo(() => ({ unreadCount, refreshUnread }), [unreadCount, refreshUnread])
  return <UnreadMessagesContext.Provider value={value}>{children}</UnreadMessagesContext.Provider>
}

export function useUnreadMessages() {
  return useContext(UnreadMessagesContext)
}
