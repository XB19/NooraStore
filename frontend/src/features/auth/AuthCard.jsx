export default function AuthCard({ title, children }) {
  return (
    <section className="authwrap">
      <div className="wrap">
        <div className="authcard">
          <span className="eyebrow">Compte Noora</span>
          <h1>{title}</h1>
          {children}
        </div>
      </div>
    </section>
  )
}
