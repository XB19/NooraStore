export default function DetailRow({ label, children }) {
  return <div className="ap-kv"><span>{label}</span><span>{children || '—'}</span></div>
}
