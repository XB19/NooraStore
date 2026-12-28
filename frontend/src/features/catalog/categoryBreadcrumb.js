/** [{ label, slug }] renvoyé par l'API → éléments du fil d'Ariane. */
export const categoryBreadcrumb = (items) => items.map(({ label, slug }) => ({ label, to: `/${slug}` }))
