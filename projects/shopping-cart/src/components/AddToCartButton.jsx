import { useCart } from '../context/CartContext'

// The leaf of the tree, three levels below App. In the prop-drilled version this
// button's onClick came from App via ProductList and ProductCard. Here it pulls
// dispatch straight from context — no component in between had to carry it.
export default function AddToCartButton({ product }) {
  const { dispatch } = useCart()
  return (
    <button onClick={() => dispatch({ type: 'ADD', payload: product })}>
      Add to cart
    </button>
  )
}
