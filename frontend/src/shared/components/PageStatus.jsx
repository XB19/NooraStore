/** Affiché tant que les données d'une page ne sont pas disponibles. */
export default function PageStatus({ error }) {
  return (
    <section className="page-head">
      <div className="wrap">
        {error
          ? <p role="alert">{error.message}</p>
          : <p role="status" className="empty">Chargement…</p>}
      </div>
    </section>
  )
}
