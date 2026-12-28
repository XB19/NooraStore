import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { TextField } from '@/shared/components/FormFields'
import { useFlash } from '@/shared/context/FlashContext'
import { useForm } from '@/shared/hooks/useForm'
import AuthCard from '../AuthCard'
import { useAuth } from '../AuthContext'
import { readReturnPath } from '../loginRedirect'

export default function RegisterPage() {
  const { register } = useAuth()
  const { addFlash } = useFlash()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const form = useForm({ username: '', email: '', phone: '', password: '', passwordConfirmation: '' })

  async function submit(account) {
    await register(account)
    navigate(readReturnPath(searchParams), { replace: true })
  }

  return (
    <AuthCard title="Créer un compte">
      <form onSubmit={form.handleSubmit(submit, (error) => addFlash(error.message, 'error'))}>
        <TextField label="Nom d'utilisateur" autoComplete="username" required {...form.field('username')} />
        <TextField label="Email" type="email" autoComplete="email" required {...form.field('email')} />
        <TextField label="Téléphone" type="tel" autoComplete="tel" {...form.field('phone')} />
        <TextField label="Mot de passe" type="password" autoComplete="new-password" required {...form.field('password')} />
        <TextField label="Confirmer le mot de passe" type="password" autoComplete="new-password" required {...form.field('passwordConfirmation')} />
        <button type="submit" className="btn btn-dark" style={{ width: '100%' }} disabled={form.submitting}>Créer mon compte</button>
      </form>
      <p className="authswitch">Déjà client ? <Link to={`/compte/connexion?${searchParams}`}>Se connecter</Link></p>
    </AuthCard>
  )
}
