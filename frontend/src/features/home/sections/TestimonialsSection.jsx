import { useEffect, useState } from 'react'
import Icon from '@/shared/components/Icon'

const ROTATION_MS = 6000

const TESTIMONIALS = [
  {
    avatar: '/img/femme-portrait.jpg',
    text: 'On a commandé un bazin brodé un mardi, payé par Flooz, livré le jeudi. Simple comme discuter sur WhatsApp.',
    author: 'Une cliente de Noora Store, Lomé',
  },
  {
    avatar: '/img/testimonial-homme-1.jpg',
    text: "J'ai commandé une chemise wax pour un mariage, la coupe était parfaite du premier coup. Le suivi de commande m'a rassuré jusqu'à la livraison.",
    author: 'Un client de Noora Store, Lomé',
  },
  {
    avatar: '/img/testimonial-femme-1.jpg',
    text: "Le pagne batik reçu était encore plus beau qu'en photo. Le paiement par T-Money a pris moins d'une minute.",
    author: 'Une cliente de Noora Store, Kara',
  },
  {
    avatar: '/img/testimonial-homme-2.jpg',
    text: "Le grand boubou en bazin riche commandé pour la fête de fin d'année a été livré à temps, avec une broderie soignée.",
    author: 'Un client de Noora Store, Sokodé',
  },
  {
    avatar: '/img/testimonial-femme-2.jpg',
    text: "J'adore pouvoir suivre ma commande en temps réel. La carte virtuelle Noora rend le paiement encore plus simple.",
    author: 'Une cliente de Noora Store, Kpalimé',
  },
]

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0)
  const show = (next) => setIndex((next + TESTIMONIALS.length) % TESTIMONIALS.length)

  // Le minuteur repart à zéro à chaque changement, y compris manuel.
  useEffect(() => {
    const timer = setTimeout(() => setIndex((index + 1) % TESTIMONIALS.length), ROTATION_MS)
    return () => clearTimeout(timer)
  }, [index])

  return (
    <section className="quote">
      <div className="wrap">
        <div className="quote-slider">
          {TESTIMONIALS.map((testimonial, i) => (
            <div key={testimonial.avatar} className={i === index ? 'quote-slide is-active' : 'quote-slide'} aria-hidden={i !== index}>
              <div className="quote-avatar"><img src={testimonial.avatar} alt="" /></div>
              <blockquote>« {testimonial.text} »</blockquote>
              <cite>— {testimonial.author}</cite>
            </div>
          ))}
          <div className="quote-nav">
            <button type="button" className="quote-arrow quote-prev" aria-label="Témoignage précédent" onClick={() => show(index - 1)}><Icon name="chevronLeft" /></button>
            <div className="quote-dots">
              {TESTIMONIALS.map((testimonial, i) => (
                <button key={testimonial.avatar} type="button" className={i === index ? 'quote-dot is-active' : 'quote-dot'} aria-label={`Témoignage ${i + 1}`} onClick={() => show(i)} />
              ))}
            </div>
            <button type="button" className="quote-arrow quote-next" aria-label="Témoignage suivant" onClick={() => show(index + 1)}><Icon name="chevronRight" /></button>
          </div>
        </div>
      </div>
    </section>
  )
}
