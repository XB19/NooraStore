import { useState } from 'react'

/** Position d'un carrousel en boucle. `previous` reste affichée dessous pendant la transition. */
export function useCarousel(length) {
  const [state, setState] = useState({ current: 0, previous: null, direction: 'forward' })

  const move = (step) => setState(({ current }) => ({
    current: (current + step + length) % length,
    previous: current,
    direction: step > 0 ? 'forward' : 'backward',
  }))

  const goTo = (index) => setState((state) => (index === state.current ? state : {
    current: index,
    previous: state.current,
    direction: index > state.current ? 'forward' : 'backward',
  }))

  return { ...state, next: () => move(1), back: () => move(-1), goTo }
}
