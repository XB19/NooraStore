import { Link } from 'react-router-dom'
import Icon from '@/shared/components/Icon'
import { pluralize } from '@/shared/utils/format'

export default function CategoriesSection({ categories }) {
  const withChildren = categories.filter((category) => category.children.length > 0)

  return (
    <>
      <section className="cats" id="categories">
        <div className="wrap">
          <div className="shead"><div><span className="kicker">Nos univers</span><h2>Trois familles, un seul atelier</h2></div></div>
          <div className="cat-grid">
            {categories.map((category) => (
              <Link className="cat-card" key={category.id} to={`/${category.slug}`}>
                {category.imageUrl && <img src={category.imageUrl} alt="" />}
                <div className="shade"></div>
                <div className="content"><h3>{category.name}</h3><span className="count">{pluralize(category.productCount, 'article')}</span></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {withChildren.map((category) => (
        <section className="subcats" key={category.id}>
          <div className="wrap">
            <div className="shead"><div><span className="kicker">{category.name}</span><h2>Par catégorie</h2></div></div>
            <div className="subcat-grid">
              {category.children.map((child) => (
                <Link className="subcat-card" key={child.id} to={`/${child.slug}`}>
                  {child.imageUrl && <img src={child.imageUrl} alt="" />}
                  <div className="shade"></div>
                  <div className="content">
                    <h4>{child.name}</h4>
                    <span className="arrow" style={{ color: '#fff' }}><Icon name="chevronRight" size={14} /></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  )
}
