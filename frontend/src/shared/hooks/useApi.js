import { useEffect, useState } from 'react'

const LOADING = { data: null, error: null }

/**
 * Charge des données au montage puis à chaque changement de `deps`.
 * Une réponse arrivée après un changement de `deps` est ignorée.
 */
export function useApi(load, deps = []) {
  const [state, setState] = useState(LOADING)

  useEffect(() => {
    let active = true
    setState(LOADING)
    load().then(
      (data) => active && setState({ data, error: null }),
      (error) => active && setState({ data: null, error }),
    )
    return () => {
      active = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  function setData(update) {
    setState((s) => ({ ...s, data: typeof update === 'function' ? update(s.data) : update }))
  }

  return { ...state, setData }
}
