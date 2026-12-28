import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { TextField } from '@/shared/components/FormFields'
import { useForm } from '@/shared/hooks/useForm'
import AuthCard from '../AuthCard'
import { useAuth } from '../AuthContext'
import { readReturnPath } from '../loginRedirect'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [error, setError] = useState(null)
  const form = useForm({ username: '', password: '' })

  async function submit(credentials) {
    setError(null)
    await login(credentials)
    navigate(readReturnPath(searchParams), { replace: true })
  }

  return (
    <AuthCard title="Connexion">
      {error && <p className="flash flash-error" role="alert">{error.message}</p>}
      <form onSubmit={form.handleSubmit(submit, setError)}>
        <TextField label="Nom d'utilisateur" autoComplete="username" required {...form.field('username')} />
        <TextField label="Mot de passe" type="password" autoComplete="current-password" required {...form.field('password')} />
        <button type="submit" className="btn btn-dark" style={{ width: '100%' }} disabled={form.submitting}>Se connecter</button>
      </form>
      <p className="authswitch">Pas encore de compte ? <Link to={`/compte/inscription?${searchParams}`}>Créer un compte</Link></p>
    </AuthCard>
  )
}
