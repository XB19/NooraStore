import { useState } from 'react'
import { useFlash } from '@/shared/context/FlashContext'
import { adminApi } from '../../adminApi'

const DELETE_STYLE = { background: 'none', border: 'none', color: 'var(--danger)', fontSize: 11 }

export default function ProductPhotos({ product }) {
  const { addFlash } = useFlash()
  const [images, setImages] = useState(product.images)

  async function run(action) {
    try {
      await action()
    } catch (error) {
      addFlash(error.fieldErrors?.image ?? error.message, 'error')
    }
  }

  function handleAdd(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    run(async () => {
      const image = await adminApi.products.addImage(product.id, data.get('image'), {
        altText: data.get('altText'),
        displayOrder: data.get('displayOrder') || 0,
      })
      setImages((list) => [...list, image].sort((a, b) => a.displayOrder - b.displayOrder))
      form.reset()
    })
  }

  function handleDelete(imageId) {
    run(async () => {
      await adminApi.products.deleteImage(product.id, imageId)
      setImages((list) => list.filter((image) => image.id !== imageId))
    })
  }

  return (
    <div className="ap-panel">
      <h2>Photos</h2>
      {images.map((image) => (
        <div className="ap-imgrow" key={image.id}>
          <img src={image.url} alt="" />
          <div className="ap-imgfields"><span>{image.altText || '—'}</span><span>ordre {image.displayOrder}</span><span></span></div>
          <div className="ap-imgdelete"><button type="button" style={DELETE_STYLE} onClick={() => handleDelete(image.id)}>Supprimer</button></div>
        </div>
      ))}
      <form onSubmit={handleAdd} className="ap-imgrow">
        <span className="ap-empty-thumb" style={{ width: 52, height: 52 }}></span>
        <div className="ap-imgfields">
          <input name="image" type="file" accept="image/*" aria-label="Photo" required />
          <input name="altText" type="text" maxLength={200} placeholder="Texte alternatif" aria-label="Texte alternatif" />
          <input name="displayOrder" type="number" min="0" defaultValue="0" placeholder="Ordre" aria-label="Ordre" />
        </div>
        <button type="submit" className="btn btn-outline" style={{ fontSize: 12 }}>Ajouter</button>
      </form>
      <p style={{ fontSize: 12, color: 'var(--ink-soft)' }}>JPEG, PNG, WebP ou GIF, 5 Mo maximum. La photo au plus petit ordre est la photo principale.</p>
    </div>
  )
}
