import { createContext, useContext } from 'react'
import { products } from '../data/products'

// A SEPARATE context for the read-only catalogue. Its value is a module
// constant that never changes, so nothing here ever causes a re-render.
// Keeping it apart from the cart is deliberate: a component that only reads
// products never wakes up when the cart changes.
const ProductsContext = createContext(null)

export function ProductsProvider({ children }) {
  return (
    <ProductsContext.Provider value={products}>
      {children}
    </ProductsContext.Provider>
  )
}

export function useProducts() {
  const ctx = useContext(ProductsContext)
  if (!ctx) {
    throw new Error('useProducts must be used inside <ProductsProvider>')
  }
  return ctx
}
