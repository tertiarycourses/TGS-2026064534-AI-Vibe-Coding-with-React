import { createContext, useContext, useReducer, useEffect, useMemo } from 'react'
import { cartReducer, initialCart } from '../state/cartReducer'

const CartContext = createContext(null)
const STORAGE_KEY = 'shopkart:cart'

// Lazy initialiser: runs ONCE on mount to seed the reducer from localStorage.
// Passing this as useReducer's third argument means the JSON.parse does not
// run on every render. The try/catch guards against a corrupt stored value.
function readStoredCart() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : initialCart
  } catch {
    return initialCart
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, initialCart, readStoredCart)

  // The useLocalStorage-style effect: whenever the cart changes, mirror it to
  // localStorage so it survives a refresh.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
  }, [cart])

  // WITHOUT useMemo this object literal would be a brand-new reference on every
  // render, and every component calling useCart() would re-render even when
  // neither cart nor dispatch actually changed. dispatch is stable, so the memo
  // only produces a new value when the cart itself changes.
  const value = useMemo(() => ({ cart, dispatch }), [cart])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  // The guard. Without it, a component used outside the provider gets `null`
  // back, then crashes on `ctx.cart` with "Cannot read properties of null" —
  // pointing at the consumer, nowhere near the real mistake (a missing
  // provider). This message names the actual fix.
  if (!ctx) {
    throw new Error('useCart must be used inside <CartProvider>')
  }
  return ctx
}
