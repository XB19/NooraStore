/** Affiché tant que les données d'une page ne sont pas disponibles. */
export default function PageStatus({ error }) {
  return (
    <section className="cathead">
      <div className="wrap">
        {error
          ? <p role="alert">{error.message}</p>
          : <p role="status" style={{ color: 'var(--ink-soft)' }}>Chargement…</p>}
      </div>
    </section>
  )
}
