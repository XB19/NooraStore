import { useEffect, useState } from 'react'
import Icon from '@/shared/components/Icon'

const VISIBLE_AFTER = 500 // px défilés

export default function BackToTopButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => setVisible(window.scrollY > VISIBLE_AFTER)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <button
      type="button"
      className={visible ? 'to-top is-visible' : 'to-top'}
      title="Revenir en haut"
      aria-label="Revenir en haut de la page"
      onClick={() => window.scrollTo({ top: 0 })}
    >
      <Icon name="arrowUp" />
    </button>
  )
}
