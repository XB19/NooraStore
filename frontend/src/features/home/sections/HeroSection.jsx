import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '@/shared/components/Icon'
import { HERO_SLIDES } from '../heroSlides'
import { useCarousel } from '../useCarousel'

const SWIPE_DISTANCE = 50 // px

function HeroSlide({ slide, state, isFirst }) {
  const Title = isFirst ? 'h1' : 'h2'
  return (
    <div className={`hero-slide ${state}`} inert={state !== 'is-current'}>
      <img className="hero-backdrop" src={slide.photo} alt="" />
      <div className="hero-photo"><img src={slide.photo} alt="" style={{ objectPosition: slide.focus }} /></div>
      <div className="hero-copy">
        <span className="hero-label">{slide.label}</span>
        <Title>{slide.title}</Title>
        <p>{slide.text}</p>
        <Link to={slide.action.to} className="btn btn-gold">{slide.action.label}</Link>
      </div>
    </div>
  )
}

export default function HeroSection() {
  const { current, previous, direction, next, back, goTo } = useCarousel(HERO_SLIDES.length)
  const [paused, setPaused] = useState(false)
  const touchStart = useRef(0)

  function slideState(index) {
    if (index === current) return 'is-current'
    return index === previous ? 'is-previous' : ''
  }

  function handleTouchEnd(e) {
    const distance = e.changedTouches[0].clientX - touchStart.current
    if (Math.abs(distance) < SWIPE_DISTANCE) return
    if (distance < 0) next()
    else back()
  }

  return (
    <section
      className={`hero is-${direction}${paused ? ' is-paused' : ''}${previous === null ? ' is-initial' : ''}`}
      aria-roledescription="carrousel"
      aria-label="À la une"
      onTouchStart={(e) => { touchStart.current = e.changedTouches[0].clientX }}
      onTouchEnd={handleTouchEnd}
    >
      {HERO_SLIDES.map((slide, index) => (
        <HeroSlide key={slide.photo} slide={slide} state={slideState(index)} isFirst={index === 0} />
      ))}

      <button type="button" className="hero-arrow hero-arrow-back" aria-label="Diapositive précédente" onClick={back}><Icon name="arrowRight" /></button>
      <button type="button" className="hero-arrow hero-arrow-next" aria-label="Diapositive suivante" onClick={next}><Icon name="arrowRight" /></button>

      <div className="hero-progress">
        {HERO_SLIDES.map((slide, index) => (
          <button type="button" key={slide.photo} aria-label={`Afficher : ${slide.label}`} aria-current={index === current} onClick={() => goTo(index)}>
            {/* La fin du remplissage de la barre déclenche la diapositive suivante. */}
            <span>{index === current && <i onAnimationEnd={next} />}</span>
          </button>
        ))}
        <button type="button" className="hero-pause" aria-label={paused ? 'Reprendre le défilement' : 'Mettre le défilement en pause'} onClick={() => setPaused(!paused)}>
          <Icon name={paused ? 'play' : 'pause'} size={16} />
        </button>
      </div>
    </section>
  )
}
