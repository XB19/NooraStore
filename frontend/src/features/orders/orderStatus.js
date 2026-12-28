export const ORDER_STATUSES = [
  { value: 'EN_ATTENTE', label: 'En attente de paiement' },
  { value: 'CONFIRMEE', label: 'Confirmée' },
  { value: 'EXPEDIEE', label: 'Expédiée' },
  { value: 'LIVREE', label: 'Livrée' },
  { value: 'ANNULEE', label: 'Annulée' },
]

export const orderStatusClass = (status) => `order-status order-status-${status.toLowerCase()}`
