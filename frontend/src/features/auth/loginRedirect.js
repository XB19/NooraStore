export const loginPath = (returnTo) => `/compte/connexion?next=${encodeURIComponent(returnTo)}`

/** Adresse de retour après connexion ; seules les pages du site sont acceptées. */
export function readReturnPath(searchParams) {
  const next = searchParams.get('next') ?? ''
  return /^\/(?![/\\])/.test(next) ? next : '/'
}
