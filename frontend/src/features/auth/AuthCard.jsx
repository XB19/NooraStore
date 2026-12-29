export default function AuthCard({ title, children }) {
  return (
    <section className="authwrap">
      <div className="wrap">
        <div className="authcard">
          <h1>{title}</h1>
          {children}
        </div>
      </div>
    </section>
  )
}
