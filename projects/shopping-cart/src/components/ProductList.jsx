import { useProducts } from '../context/ProductsContext'
import ProductCard from './ProductCard'

export default function ProductList() {
  const products = useProducts()

  // ProductList reads the catalogue and nothing else. It does not know the cart
  // exists, and it passes no cart props to ProductCard — the only prop it hands
  // down is `product`, which the card genuinely uses.
  return (
    <div className='grid'>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
