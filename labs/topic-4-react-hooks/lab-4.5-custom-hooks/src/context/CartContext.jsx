import { createContext, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

const CartContext = createContext(null)

// The reducer stays exactly as it was in Lab 4.4 — a pure (state, action) => state
// function. A reducer is just a function, so it does not need useReducer to run:
// we can drive it with any state setter, including the one from useLocalStorage.
function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return state.includes(action.id) ? state : [...state, action.id]
    case 'REMOVE':
      return state.filter((id) => id !== action.id)
    case 'CLEAR':
      return []
    default:
      throw new Error(`Unknown cart action: ${action.type}`)
  }
}

export function CartProvider({ children }) {
  // One line swaps in persistence. useLocalStorage returns [value, setValue] just
  // like useState, so the setter accepts an updater function.
  const [cart, setCart] = useLocalStorage('skillforge-cart', [])

  // Route every change through the pure reducer, then hand the result to setCart.
  const dispatch = (action) => setCart((state) => cartReducer(state, action))

  const value = useMemo(
    () => ({
      cart,
      add: (id) => dispatch({ type: 'ADD', id }),
      remove: (id) => dispatch({ type: 'REMOVE', id }),
      clear: () => dispatch({ type: 'CLEAR' }),
    }),
    [cart],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside a CartProvider')
  return ctx
}
