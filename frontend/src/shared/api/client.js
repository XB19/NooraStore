/** Erreur renvoyée par l'API : { message, fieldErrors: { champ: message } }. */
export class ApiError extends Error {
  constructor(status, body) {
    super(body?.message || 'Une erreur est survenue. Réessayez plus tard.')
    this.status = status
    this.fieldErrors = body?.fieldErrors ?? {}
  }
}

let onUnauthorized = () => {}

/** Appelé quand le serveur ne reconnaît plus la session. */
export function setUnauthorizedHandler(handler) {
  onUnauthorized = handler
}

function readCsrfToken() {
  const match = document.cookie.match(/(?:^|; )XSRF-TOKEN=([^;]*)/)
  return match ? decodeURIComponent(match[1]) : null
}

async function getCsrfToken() {
  if (!readCsrfToken()) await fetch('/api/auth/csrf')
  return readCsrfToken()
}

async function parseBody(response) {
  const text = await response.text()
  if (!text) return null
  try {
    return JSON.parse(text)
  } catch {
    return null
  }
}

async function request(method, path, body) {
  const headers = {}
  if (method !== 'GET') headers['X-XSRF-TOKEN'] = await getCsrfToken()

  // Pour un FormData, le navigateur fixe lui-même le Content-Type.
  const isFormData = body instanceof FormData
  if (body !== undefined && !isFormData) headers['Content-Type'] = 'application/json'

  const response = await fetch(`/api${path}`, {
    method,
    headers,
    body: body === undefined || isFormData ? body : JSON.stringify(body),
  })
  const data = await parseBody(response)

  if (!response.ok) {
    if (response.status === 401) onUnauthorized()
    throw new ApiError(response.status, data)
  }
  return data
}

export const api = {
  get: (path) => request('GET', path),
  post: (path, body) => request('POST', path, body),
  put: (path, body) => request('PUT', path, body),
  patch: (path, body) => request('PATCH', path, body),
  delete: (path) => request('DELETE', path),
}
