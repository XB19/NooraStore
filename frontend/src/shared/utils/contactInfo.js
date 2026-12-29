/** Coordonnées de la boutique, utilisées dans tout le site. */
export const CONTACT = {
  phone: '+228 92 02 73 95',
  phoneLink: 'tel:+22892027395',
  whatsappLink: 'https://wa.me/22892027395',
  email: 'contact@noorastore.tg',
  emailLink: 'mailto:contact@noorastore.tg',
}

/** Ouvre WhatsApp vers la boutique avec un message déjà rédigé. */
export const whatsappMessageLink = (message) => `${CONTACT.whatsappLink}?text=${encodeURIComponent(message)}`

export const whatsappOrderLink = (product) => whatsappMessageLink(`Bonjour, je souhaite commander : ${product.name}.`)
