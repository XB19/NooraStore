const STATS = [
  { value: '1 200+', label: 'Modèles de tissus' },
  { value: '24h', label: 'Livraison à Lomé' },
  { value: '100%', label: 'Mobile Money accepté' },
  { value: '4,8/5', label: 'Note moyenne clients' },
]

export default function StatsSection() {
  return (
    <section className="stats">
      <div className="wrap">
        {STATS.map((stat) => <div key={stat.label}><div className="num">{stat.value}</div><div className="lab">{stat.label}</div></div>)}
      </div>
    </section>
  )
}
