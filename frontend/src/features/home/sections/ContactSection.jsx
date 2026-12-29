import ContactForm from '@/features/contact/ContactForm'
import Icon from '@/shared/components/Icon'
import { CONTACT } from '@/shared/utils/contactInfo'

export default function ContactSection() {
  return (
    <section className="home-section" id="contact">
      <div className="wrap">
        <div className="section-head"><h2>Discutons de votre prochaine tenue</h2></div>
        <div className="contact-grid">
          <div className="contact-info">
            <img src="/img/contact-phone.jpg" alt="Une cliente au téléphone" loading="lazy" />
            <ul>
              <li><Icon name="phone" /><a href={CONTACT.phoneLink}>{CONTACT.phone}</a></li>
              <li><Icon name="chat" /><a href={CONTACT.whatsappLink} target="_blank" rel="noopener noreferrer">Écrire sur WhatsApp</a></li>
              <li><Icon name="mail" /><a href={CONTACT.emailLink}>{CONTACT.email}</a></li>
              <li><Icon name="pin" />Lomé, Togo</li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
