import { useState } from 'react'
import ProductBadges from './ProductBadges'

export default function ProductGallery({ product }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const { images } = product
  const active = images[activeIndex]

  return (
    <div className={images.length > 1 ? 'pd-gallery' : 'pd-gallery is-single'}>
      <div className="pd-main">
        {active && <img src={active.url} alt={active.altText || product.name} />}
        <ProductBadges product={product} />
      </div>
      {images.length > 1 && (
        <div className="pd-thumbs">
          {images.map((image, index) => (
            <button key={image.id} type="button" className={index === activeIndex ? 'pd-thumb is-active' : 'pd-thumb'} aria-label={`Photo ${index + 1}`} onClick={() => setActiveIndex(index)}>
              <img src={image.url} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
