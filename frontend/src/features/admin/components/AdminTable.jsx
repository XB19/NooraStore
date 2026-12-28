import AdminStatus from './AdminStatus'

/** columns : titres ; rows : données (null pendant le chargement) ; renderRow : ligne <tr>. */
export default function AdminTable({ columns, rows, error, emptyMessage, renderRow }) {
  if (!rows) return <AdminStatus error={error} />
  return (
    <div className="ap-table-wrap">
      <table className="ap-table">
        <thead><tr>{columns.map((column, index) => <th key={index}>{column}</th>)}</tr></thead>
        <tbody>
          {rows.length > 0
            ? rows.map(renderRow)
            : <tr><td colSpan={columns.length} className="ap-empty">{emptyMessage}</td></tr>}
        </tbody>
      </table>
    </div>
  )
}
