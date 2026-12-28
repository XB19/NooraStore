export default function AdminHeader({ kicker, title, subtitle, children }) {
  return (
    <div className="ap-topbar">
      <div>
        <span className="ap-kicker">{kicker}</span>
        <h1>{title}</h1>
        {subtitle && <div className="sub">{subtitle}</div>}
      </div>
      {children}
    </div>
  )
}
