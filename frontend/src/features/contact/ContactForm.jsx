import { TextAreaField, TextField } from '@/shared/components/FormFields'
import { useFlash } from '@/shared/context/FlashContext'
import { useForm } from '@/shared/hooks/useForm'
import { contactApi } from './contactApi'

const EMPTY = { name: '', email: '', phone: '', subject: '', message: '' }

export default function ContactForm() {
  const { addFlash } = useFlash()
  const form = useForm(EMPTY)

  async function submit(message) {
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
      <button type="submit" className="btn btn-dark" disabled={form.submitting}>Envoyer le message</button>
    </form>
  )
}
