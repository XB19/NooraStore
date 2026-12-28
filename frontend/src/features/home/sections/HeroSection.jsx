import { Link } from 'react-router-dom'

const COLLECTIONS = [
  { to: '/tissus', label: 'Wax Premium', image: '/img/wax-premium.jpg', alt: 'Tissu wax coloré' },
  { to: '/vetements-homme', label: 'Collection Homme', image: '/img/homme-imprime.jpg', alt: 'Tenue homme imprimée' },
  { to: '/vetements-femme', label: 'Collection Femme', image: '/img/femmes-ceremonie.jpg', alt: 'Femmes en tenues colorées' },
]

const STEPS = [
  { title: 'Choisir', text: "Des centaines de tissus et tenues, en boutique ou sur l'app." },
  { title: 'Payer', text: 'Flooz, T-Money ou carte virtuelle Noora — sans détour.' },
  { title: 'Recevoir', text: 'Livraison suivie, chez vous ou en atelier.' },
]

export default function HeroSection() {
  return (
    <>
      <section className="hero">
        <div className="hero-texture"></div>
        <div className="wrap grid">
          <div className="hero-copy">
            <span className="kicker">— Boutique &amp; atelier — Lomé, Togo</span>
            <h1>Des tissus qui <i>portent</i><br />une histoire.</h1>
            <p>Wax, bazin et kenté choisis à la main, tenues homme, femme et enfants sur-mesure, et accessoires. Commandez en ligne, réglez par Flooz, T-Money ou carte virtuelle, et faites-vous livrer.</p>
            <div className="hero-ctas">
              <Link to="/catalogue" className="btn btn-cream">Voir la boutique</Link>
              <Link to="/#cardapp" className="btn btn-line">Télécharger l'app</Link>
            </div>
          </div>
          <div className="hero-visual">
            {COLLECTIONS.map((collection, index) => (
              <Link className={`fold fold-${index + 1}`} key={collection.to} to={collection.to}>
                <img src={collection.image} alt={collection.alt} /><span>{collection.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="triad">
        <div className="wrap">
          {STEPS.map((step, index) => (
            <div className="triad-item" key={step.title}>
              <span className="num">0{index + 1}</span><div><h4>{step.title}</h4><p>{step.text}</p></div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
