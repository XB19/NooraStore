import { useFlash } from '@/shared/context/FlashContext'

export default function FlashMessages({ className = '' }) {
  const { flashes, dismissFlash } = useFlash()

  return (
    <div className={flashes.length > 0 ? `flash-wrap ${className}` : undefined} aria-live="polite">
      {flashes.map((flash) => (
        <div key={flash.id} className={`flash flash-${flash.type}`} onClick={() => dismissFlash(flash.id)}>
          {flash.message}
        </div>
      ))}
    </div>
  )
}
