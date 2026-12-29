/**
 * Copie le catalogue du site complet dans la version vitrine.
 * À relancer après une modification des produits, serveur démarré : npm run export:vitrine
 */
import { createHash } from 'node:crypto'
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const SERVER = process.env.SERVER_URL ?? 'http://localhost:8080'
const ROOT = fileURLToPath(new URL('..', import.meta.url))
const SITE_IMAGES = path.join(ROOT, 'public/img')
const EXPORTED_IMAGES = path.join(SITE_IMAGES, 'catalogue')

async function load(url) {
  const response = await fetch(SERVER + url)
  if (!response.ok) throw new Error(`${url} : erreur ${response.status}`)
  return response
}
const get = async (url) => (await load(`/api${url}`)).json()
const hash = (content) => createHash('sha1').update(content).digest('hex')

const [home, categories, cards] = await Promise.all([get('/home'), get('/categories'), get('/products?q=')])
const details = await Promise.all(cards.map((card) => get(`/products/${encodeURIComponent(card.slug)}`)))

// Une photo déjà présente dans public/img est réutilisée plutôt que copiée.
await rm(EXPORTED_IMAGES, { recursive: true, force: true })
const knownImages = new Map()
for (const file of await readdir(SITE_IMAGES)) {
  knownImages.set(hash(await readFile(path.join(SITE_IMAGES, file))), `/img/${file}`)
}

async function exportImage(url) {
  if (!url) return null
  const content = Buffer.from(await (await load(url)).arrayBuffer())
  const key = hash(content)
  if (!knownImages.has(key)) {
    const file = `${key.slice(0, 12)}${path.extname(url)}`
    await mkdir(EXPORTED_IMAGES, { recursive: true })
    await writeFile(path.join(EXPORTED_IMAGES, file), content)
    knownImages.set(key, `/img/catalogue/${file}`)
  }
  return knownImages.get(key)
}

async function exportCategories(tree) {
  const result = []
  for (const category of tree) {
    result.push({
      ...category,
      imageUrl: await exportImage(category.imageUrl),
      children: await exportCategories(category.children),
    })
  }
  return result
}

const products = []
for (const { product, breadcrumb } of details) {
  const images = []
  for (const image of product.images) images.push({ ...image, url: await exportImage(image.url) })
  products.push({ ...product, categorySlug: breadcrumb.at(-1).slug, images })
}

const catalogue = {
  categories: await exportCategories(categories),
  products,
  featuredSlugs: home.featuredProducts.map((product) => product.slug),
}
await writeFile(path.join(ROOT, 'src/showcase/catalogue.json'), `${JSON.stringify(catalogue, null, 2)}\n`)
console.log(`Vitrine : ${products.length} produits exportés.`)
