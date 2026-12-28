import Breadcrumb from './Breadcrumb'

export default function PageHeader({ title, breadcrumb, count }) {
  return (
    <section className="cathead">
      <div className="wrap">
        <Breadcrumb items={breadcrumb} />
        {title && <h1>{title}</h1>}
        {count && <span className="count">{count}</span>}
      </div>
    </section>
  )
}
