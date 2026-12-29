import ProductCard from './ProductCard'

export default function ProductGrid({ products, emptyMessage = 'Aucun article ici pour le moment.' }) {
  if (products.length === 0) return <p className="empty">{emptyMessage}</p>
  return <div className="pgrid">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>
}
