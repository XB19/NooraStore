import { Link } from 'react-router-dom'
import PageHeader from '@/shared/components/PageHeader'

export default function NotFoundPage() {
  return (
    <>
      <PageHeader title="Page introuvable" breadcrumb={[{ label: 'Page introuvable' }]} />
      <section className="products">
        <div className="wrap"><Link to="/" className="btn btn-dark">Retour à l'accueil</Link></div>
      </section>
    </>
  )
}
