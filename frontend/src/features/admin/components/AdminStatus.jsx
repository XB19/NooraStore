/** Affiché tant que les données ne sont pas disponibles. */
export default function AdminStatus({ error }) {
  return <p className="ap-empty" role={error ? 'alert' : 'status'}>{error ? error.message : 'Chargement…'}</p>
}
