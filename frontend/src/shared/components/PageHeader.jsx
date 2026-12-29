import Breadcrumb from './Breadcrumb'

export default function PageHeader({ title, breadcrumb, count }) {
  return (
    <div className="page-head wrap">
      <Breadcrumb items={breadcrumb} />
      {title && <h1>{title}{count !== undefined && <span className="count">({count})</span>}</h1>}
    </div>
  )
}
