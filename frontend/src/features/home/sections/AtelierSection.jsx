import { CONTACT } from '@/shared/utils/contactInfo'

const STEPS = [
  { title: 'Choisissez votre tissu', text: 'Wax, bazin, kenté ou batik, en ligne ou en boutique.' },
  { title: 'Donnez-nous vos mesures', text: "À l'atelier, ou par WhatsApp si vous êtes loin." },
  { title: 'Recevez votre tenue', text: 'Livrée chez vous ou à retirer à Lomé.' },
]

export default function AtelierSection() {
  return (
    <section className="atelier" id="atelier">
      <div className="wrap atelier-grid">
        <img src="/img/homme-imprime.jpg" alt="Tunique homme bordeaux à broderie blanche" loading="lazy" />
        <div className="atelier-copy">
          <h2>Votre tenue, cousue à vos mesures</h2>
          <p>Mariage, baptême, fête ou bureau : notre atelier confectionne la tenue que vous avez en tête.</p>
          <ol className="atelier-steps">
            {STEPS.map((step) => <li key={step.title}><b>{step.title}</b><span>{step.text}</span></li>)}
          </ol>
          <a href={CONTACT.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-dark">Prendre rendez-vous sur WhatsApp</a>
        </div>
      </div>
    </section>
  )
}
