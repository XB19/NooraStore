export const isOnSale = (product) => product.oldPrice > product.price

/** Réduction en pourcentage entier : 35 000 → 28 000 = 20. */
export const discountPercent = (product) => Math.round((1 - product.price / product.oldPrice) * 100)
