import { Link } from 'react-router-dom'

/** Affiché tant que les données d'une page ne sont pas disponibles. */
export default function PageStatus({ error }) {
  return (
    <section className="page-head">
      <div className="wrap">
        {error ? (
          <div role="alert" className="page-error">
            <h1>{error.message}</h1>
            <Link to="/" className="btn btn-dark">Retour à l'accueil</Link>
          </div>
        ) : <p role="status" className="empty">Chargement…</p>}
      </div>
    </section>
  )
}
