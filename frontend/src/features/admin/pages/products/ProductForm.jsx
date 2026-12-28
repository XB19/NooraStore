import { Link, useNavigate } from 'react-router-dom'
import { SelectField, TextAreaField, TextField } from '@/shared/components/FormFields'
import { useFlash } from '@/shared/context/FlashContext'
import { useForm } from '@/shared/hooks/useForm'
import { adminApi } from '../../adminApi'

function toFormValues(product) {
  return {
    name: product?.name ?? '',
    slug: product?.slug ?? '',
    categoryId: product?.categoryId ?? '',
    description: product?.description ?? '',
    price: product?.price ?? '',
    oldPrice: product?.oldPrice ?? '',
    lengthM: product?.lengthM ?? '',
    badge: product?.badge ?? '',
    active: product?.active ?? true,
    featured: product?.featured ?? false,
  }
}

/** L'API attend `null` pour un champ facultatif laissé vide. */
function toPayload(values) {
  return { ...values, oldPrice: values.oldPrice || null, lengthM: values.lengthM || null }
}

function Checkbox({ id, label, ...props }) {
  return <div className="ap-checkline"><input id={id} type="checkbox" {...props} /><label htmlFor={id}>{label}</label></div>
}

export default function ProductForm({ product, categories }) {
  const navigate = useNavigate()
  const { addFlash } = useFlash()
  const form = useForm(toFormValues(product))

  const categoryOptions = [
    { value: '', label: '—' },
    ...categories.map(({ id, name, parentName }) => ({ value: id, label: parentName ? `${parentName} · ${name}` : name })),
  ]

  async function submit(values) {
    if (product) {
      const saved = await adminApi.products.update(product.id, toPayload(values))
      form.setValues(toFormValues(saved))
      addFlash('Produit mis à jour.', 'success')
    } else {
      const created = await adminApi.products.create(toPayload(values))
      addFlash('Produit créé : vous pouvez maintenant ajouter ses photos.', 'success')
      navigate(`/gestion/produits/${created.id}/modifier`, { replace: true })
    }
  }

  return (
    <form onSubmit={form.handleSubmit(submit, (error) => addFlash(error.message, 'error'))}>
      <div className="ap-panel">
        <h2>Informations générales</h2>
        <div className="ap-form-grid">
          <TextField label="Nom" placeholder="Ex : Wax hollandais 6 yards" required {...form.field('name')} />
          <SelectField label="Catégorie" options={categoryOptions} required {...form.field('categoryId')} />
          <TextField label="Slug (URL)" placeholder="Laisser vide pour générer automatiquement" {...form.field('slug')} />
          <TextField label="Badge" placeholder="Ex : Promo, Nouveau" {...form.field('badge')} />
          <TextAreaField label="Description" rows={4} full {...form.field('description')} />
        </div>
      </div>

      <div className="ap-panel">
        <h2>Prix</h2>
        <div className="ap-form-grid">
          <TextField label="Prix (FCFA)" type="number" min="0" required {...form.field('price')} />
          <TextField label="Ancien prix — laisser vide si pas de promo (FCFA)" type="number" min="0" {...form.field('oldPrice')} />
          <TextField label="Longueur (m) — tissus uniquement" type="number" min="0.1" step="0.01" {...form.field('lengthM')} />
        </div>
        <Checkbox id="product-active" name="active" label="Produit actif (visible sur le site)" checked={form.values.active} onChange={form.handleChange} />
        <Checkbox id="product-featured" name="featured" label="Mis en avant sur la page d'accueil" checked={form.values.featured} onChange={form.handleChange} />
      </div>

      <div className="ap-form-actions" style={{ marginBottom: 24 }}>
        <button type="submit" className="btn btn-dark" disabled={form.submitting}>{product ? 'Enregistrer les modifications' : 'Créer le produit'}</button>
        <Link to="/gestion/produits" className="btn btn-outline">Annuler</Link>
      </div>
    </form>
  )
}
