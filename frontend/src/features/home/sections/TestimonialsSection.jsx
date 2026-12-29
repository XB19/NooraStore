const TESTIMONIALS = [
  {
    avatar: '/img/femme-portrait.jpg',
    text: 'On a commandé un bazin brodé un mardi, payé par Flooz, livré le jeudi. Simple comme discuter sur WhatsApp.',
    author: 'Une cliente, Lomé',
  },
  {
    avatar: '/img/testimonial-homme-2.jpg',
    text: "Le grand boubou en bazin riche commandé pour la fête de fin d'année a été livré à temps, avec une broderie soignée.",
    author: 'Un client, Sokodé',
  },
  {
    avatar: '/img/testimonial-femme-1.jpg',
    text: "Le pagne batik reçu était encore plus beau qu'en photo. Le paiement par T-Money a pris moins d'une minute.",
    author: 'Une cliente, Kara',
  },
]

export default function TestimonialsSection() {
  return (
    <section className="home-section">
      <div className="wrap">
        <div className="section-head"><h2>Ils portent Noora</h2></div>
        <div className="quotes">
          {TESTIMONIALS.map((testimonial) => (
            <figure key={testimonial.author}>
              <blockquote>« {testimonial.text} »</blockquote>
              <figcaption><img src={testimonial.avatar} alt="" loading="lazy" />{testimonial.author}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
