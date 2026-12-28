import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { SelectField, TextField } from '@/shared/components/FormFields'
import { useFlash } from '@/shared/context/FlashContext'
import { useApi } from '@/shared/hooks/useApi'
import { useForm } from '@/shared/hooks/useForm'
import { adminApi } from '../../adminApi'
import AdminHeader from '../../components/AdminHeader'
import AdminStatus from '../../components/AdminStatus'

const LIST = '/gestion/categories'

function toFormValues(category) {
  return {
    name: category?.name ?? '',
    slug: category?.slug ?? '',
    parentId: category?.parentId ?? '',
    displayOrder: category?.displayOrder ?? 0,
  }
}

function CategoryForm({ category, categories }) {
  const navigate = useNavigate()
  const { addFlash } = useFlash()
  const form = useForm(toFormValues(category))
  const [imageFile, setImageFile] = useState(null)

  const parentOptions = categories
    .filter((candidate) => candidate.id !== category?.id)
    .map((candidate) => ({ value: candidate.id, label: candidate.name }))

  async function submit(values) {
    const payload = { ...values, parentId: values.parentId || null }
    const saved = category
      ? await adminApi.categories.update(category.id, payload)
      : await adminApi.categories.create(payload)
    if (imageFile) {
      try {
        await adminApi.categories.updateImage(saved.id, imageFile)
      } catch (error) {
        // La catégorie est déjà enregistrée : on reste sur sa fiche pour réessayer l'image.
        addFlash(`Catégorie enregistrée, mais pas son image. ${error.fieldErrors.image ?? error.message}`, 'error')
        navigate(`${LIST}/${saved.id}/modifier`)
        return
      }
    }
    addFlash(category ? 'Catégorie mise à jour.' : 'Catégorie créée.', 'success')
    navigate(LIST)
  }

  return (
    <form onSubmit={form.handleSubmit(submit, (error) => addFlash(error.message, 'error'))}>
      <div className="ap-panel" style={{ maxWidth: 640 }}>
        <div className="ap-form-grid">
          <TextField label="Nom" placeholder="Ex : Tissus" required {...form.field('name')} />
          <TextField label="Slug (URL)" placeholder="Laisser vide pour générer automatiquement" {...form.field('slug')} />
          <SelectField label="Catégorie parente" options={[{ value: '', label: '—' }, ...parentOptions]} {...form.field('parentId')} />
          <TextField label="Ordre d'affichage" type="number" min="0" required {...form.field('displayOrder')} />
          <div className="field field-full">
            <label htmlFor="category-image">Image de présentation</label>
            {category?.imageUrl && <img src={category.imageUrl} alt="" style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 6, marginBottom: 10, display: 'block' }} />}
            <input id="category-image" type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0] ?? null)} />
          </div>
        </div>
      </div>
      <div className="ap-form-actions">
        <button type="submit" className="btn btn-dark" disabled={form.submitting}>{category ? 'Enregistrer' : 'Créer la catégorie'}</button>
        <Link to={LIST} className="btn btn-outline">Annuler</Link>
      </div>
    </form>
  )
}

export default function CategoryFormPage() {
  const { id } = useParams()
  const { data, error } = useApi(
    () => Promise.all([adminApi.categories.list(), id ? adminApi.categories.get(id) : null]),
    [id],
  )

  if (!data) return <AdminStatus error={error} />

  const [categories, category] = data
  return (
    <>
      <AdminHeader kicker="Catégories" title={category ? category.name : 'Nouvelle catégorie'}>
        <Link to={LIST} className="btn btn-outline">← Retour à la liste</Link>
      </AdminHeader>
      <CategoryForm category={category} categories={categories} />
    </>
  )
}
