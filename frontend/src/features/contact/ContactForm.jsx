import { TextAreaField, TextField } from '@/shared/components/FormFields'
import { useFlash } from '@/shared/context/FlashContext'
import { useForm } from '@/shared/hooks/useForm'
import { whatsappMessageLink } from '@/shared/utils/contactInfo'
import { IS_SHOWCASE } from '@/showcase/isShowcase'
import { contactApi } from './contactApi'

const EMPTY = { name: '', email: '', phone: '', subject: '', message: '' }

/** Sans serveur, le message part par WhatsApp, prêt à être envoyé. */
function openWhatsapp({ name, email, phone, subject, message }) {
  const lines = [subject && `Sujet : ${subject}`, message, name, email, phone]
  window.location.href = whatsappMessageLink(lines.filter(Boolean).join('\n'))
}

export default function ContactForm() {
  const { addFlash } = useFlash()
  const form = useForm(EMPTY)

  async function submit(message) {
    if (IS_SHOWCASE) {
      openWhatsapp(message)
      return
    }
    await contactApi.send(message)
    form.setValues(EMPTY)
    addFlash('Merci ! Votre message a bien été envoyé, nous vous répondrons rapidement.', 'success')
  }

  return (
    <form className="contact-form" onSubmit={form.handleSubmit(submit, (error) => addFlash(error.message, 'error'))}>
      <TextField label="Nom" autoComplete="name" required {...form.field('name')} />
      <TextField label="Email" type="email" autoComplete="email" {...form.field('email')} />
      <TextField label="Téléphone" type="tel" autoComplete="tel" {...form.field('phone')} />
      <TextField label="Sujet" {...form.field('subject')} />
      <TextAreaField label="Message" rows={6} full required {...form.field('message')} />
      <button type="submit" className="btn btn-dark" disabled={form.submitting}>{IS_SHOWCASE ? 'Envoyer sur WhatsApp' : 'Envoyer le message'}</button>
    </form>
  )
}
