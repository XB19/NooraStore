import Icon from '@/shared/components/Icon'

const STEPS = [
  { icon: 'search', title: 'Choisissez', text: "Parcourez tissus, vêtements et accessoires en boutique ou via l'app." },
  { icon: 'bag', title: 'Commandez', text: 'Ajoutez au panier, validez votre commande en ligne.' },
  { icon: 'card', title: 'Payez', text: 'Flooz, T-Money ou carte virtuelle Noora.', pills: ['Flooz', 'T-Money', 'Carte'] },
  { icon: 'truck', title: 'Recevez', text: 'Livraison à domicile avec suivi en direct du livreur.' },
]

export default function HowItWorksSection() {
  return (
    <section className="how" id="how">
      <div className="wrap">
        <div className="shead" style={{ marginBottom: 44 }}><div><span className="kicker">Étape par étape</span><h2>De la boutique à votre porte</h2></div></div>
        <div className="how-grid">
          {STEPS.map((step) => (
            <div className="how-item" key={step.title}>
              <div className="idx"><Icon name={step.icon} /></div>
              <h4>{step.title}</h4>
              <p>
                {step.text}
                {step.pills && <span className="paypills">{step.pills.map((pill) => <span className="paypill" key={pill}>{pill}</span>)}</span>}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
