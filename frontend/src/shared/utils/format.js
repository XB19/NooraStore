const NUMBER = new Intl.NumberFormat('fr-FR')
const DATE = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'short' })
const DATE_TIME = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'short', timeStyle: 'short' })

export const formatPrice = (amount) => `${NUMBER.format(amount)} F`
export const formatNumber = (value) => NUMBER.format(value)
export const formatDate = (iso) => DATE.format(new Date(iso))
export const formatDateTime = (iso) => DATE_TIME.format(new Date(iso))

/** pluralize(2, 'article') → « 2 articles » */
export const pluralize = (count, word) => `${NUMBER.format(count)} ${word}${count > 1 ? 's' : ''}`

export const whatsappLink = (phone) => `https://wa.me/${phone.replace(/\D/g, '')}`
