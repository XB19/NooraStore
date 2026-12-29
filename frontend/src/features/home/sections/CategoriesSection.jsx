import { Link } from 'react-router-dom'
import { pluralize } from '@/shared/utils/format'

export default function CategoriesSection({ categories }) {
  const subcategories = categories.flatMap((category) => category.children)

  return (
    <section className="home-section" id="categories">
      <div className="wrap">
        <div className="section-head"><h2>Nos univers</h2></div>
        <div className="universe-grid">
          {categories.map((category) => (
            <Link className="tile" key={category.id} to={`/${category.slug}`}>
              {category.imageUrl && <img src={category.imageUrl} alt="" />}
              <div><h3>{category.name}</h3><span>{pluralize(category.productCount, 'article')}</span></div>
            </Link>
          ))}
        </div>
        {subcategories.length > 0 && (
          <div className="subcategories">
            {subcategories.map((category) => (
              <Link key={category.id} to={`/${category.slug}`}>
                {category.imageUrl && <img src={category.imageUrl} alt="" />}{category.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
