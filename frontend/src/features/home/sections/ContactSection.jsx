import ContactForm from '@/features/contact/ContactForm'
import Icon from '@/shared/components/Icon'
import { CONTACT } from '@/shared/utils/contactInfo'

function ContactLine({ icon, children }) {
  return <div className="cline"><span className="ic"><Icon name={icon} size={13} /></span> {children}</div>
}

export default function ContactSection() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="shead" style={{ justifyContent: 'center', textAlign: 'center', flexDirection: 'column', alignItems: 'center' }}>
          <span className="kicker">Contact</span><h2>Discutons de votre prochaine tenue</h2>
        </div>
        <div className="contact-grid">
          <div className="contact-left">
            <div className="contact-photo">
              <img src="/img/contact-phone.jpg" alt="Une cliente joignable facilement par téléphone et WhatsApp" />
              <span className="contact-photo-tag">Réponse rapide par téléphone &amp; WhatsApp</span>
            </div>
            <div className="bizcard">
              <div className="left">
                <h3>Noora Store</h3>
                <div className="tag">TISSUS · VÊTEMENTS · ACCESSOIRES</div>
                <ContactLine icon="phone"><a href={CONTACT.phoneLink}>{CONTACT.phone}</a></ContactLine>
                <ContactLine icon="chat"><a href={CONTACT.whatsappLink} target="_blank" rel="noopener noreferrer">WhatsApp : {CONTACT.phone}</a></ContactLine>
                <ContactLine icon="mail"><a href={CONTACT.emailLink}>{CONTACT.email}</a></ContactLine>
                <ContactLine icon="pin">Lomé, Maritime, Togo</ContactLine>
              </div>
              <div className="right"><div className="qr" style={{ width: 80, height: 80 }}></div><span>Scanner le contact</span></div>
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
