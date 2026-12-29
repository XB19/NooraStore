import Icon from '@/shared/components/Icon'

const ASSURANCES = [
  { icon: 'truck', title: 'Livraison sous 24h', text: 'à Lomé et environs' },
  { icon: 'card', title: 'Paiement mobile', text: 'Flooz, T-Money, carte virtuelle' },
  { icon: 'scissors', title: 'Atelier sur-mesure', text: 'cousu selon vos mensurations' },
  { icon: 'chat', title: 'Réponse rapide', text: 'par téléphone et WhatsApp' },
]

export default function AssurancesSection() {
  return (
    <section className="assurances" aria-label="Nos services">
      <ul className="wrap">
        {ASSURANCES.map((item) => (
          <li key={item.title}><Icon name={item.icon} /><div><b>{item.title}</b><span>{item.text}</span></div></li>
        ))}
      </ul>
    </section>
  )
}
